import { useState, useEffect } from "react";
import { OrderCard, Order } from "../components/OrderCard";
import { PaymentConfirmDialog } from "../components/PaymentConfirmDialog";
import { Sparkles } from "lucide-react";
import { OrderItem } from "../types/products";
import { toast } from "sonner";

// Mock data
const initialOrders: Order[] = [
  {
    id: "1",
    customerName: "Ahmet Yılmaz",
    phoneNumber: "0532 123 4567",
    address: "Atatürk Mahallesi, Çiçek Sokak No: 42, Daire: 5, Kadıköy",
    time: "14:30",
    items: [
      { productType: "19L_DAMACANA", brand: "SakaSu", quantity: 3 },
      { productType: "24LU_SODA", brand: "SakaSu", quantity: 1 },
    ],
  },
  {
    id: "2",
    customerName: "Ayşe Demir",
    phoneNumber: "0541 987 6543",
    address: "Bağdat Caddesi, Palmiye Apartmanı No: 156, Kat: 3, Maltepe",
    time: "14:45",
    items: [
      { productType: "19L_DAMACANA", brand: "ÇamSu", quantity: 2 },
      { productType: "1.5L_PET", brand: "ÇamSu", quantity: 6 },
    ],
  },
  {
    id: "3",
    customerName: "Mehmet Kaya",
    phoneNumber: "0505 555 1234",
    address: "İstiklal Mahallesi, Gül Sokak No: 8, Zemin Kat, Kartal",
    time: "15:00",
    items: [
      { productType: "5L_PET", brand: "SakaSu", quantity: 4 },
      { productType: "0.5L_PET", brand: "SakaSu", quantity: 12 },
    ],
  },
];

export function Dashboard() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [paymentDialog, setPaymentDialog] = useState<{
    isOpen: boolean;
    orderId: string | null;
    paymentMethod: "cash" | "card" | "debt" | null;
    order: Order | null;
  }>({
    isOpen: false,
    orderId: null,
    paymentMethod: null,
    order: null,
  });

  // Load orders from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("activeOrders");
    if (stored) {
      const loadedOrders = JSON.parse(stored);
      setOrders(loadedOrders.length > 0 ? loadedOrders : initialOrders);
    }
  }, []);

  // Listen for new orders from Customers page
  useEffect(() => {
    const handleNewOrder = (event: CustomEvent<Order>) => {
      setOrders((prev) => {
        const updated = [event.detail, ...prev];
        localStorage.setItem("activeOrders", JSON.stringify(updated));
        return updated;
      });
    };

    window.addEventListener("newOrder" as any, handleNewOrder as any);
    return () => {
      window.removeEventListener("newOrder" as any, handleNewOrder as any);
    };
  }, []);

  const handlePaymentClick = (
    orderId: string,
    paymentMethod: "cash" | "card" | "debt"
  ) => {
    const order = orders.find((o) => o.id === orderId);
    if (order) {
      setPaymentDialog({
        isOpen: true,
        orderId,
        paymentMethod,
        order,
      });
    }
  };

  const handlePaymentConfirm = (finalAmount: number, notes: string) => {
    if (paymentDialog.orderId && paymentDialog.order && paymentDialog.paymentMethod) {
      // Remove from active orders
      const updatedOrders = orders.filter((order) => order.id !== paymentDialog.orderId);
      setOrders(updatedOrders);
      localStorage.setItem("activeOrders", JSON.stringify(updatedOrders));

      // Add to delivered orders
      const deliveredOrder = {
        ...paymentDialog.order,
        deliveredAt: new Date(),
        paymentMethod: paymentDialog.paymentMethod,
        paidAmount: finalAmount,
        notes: notes || undefined,
      };

      // Save to localStorage directly
      const stored = localStorage.getItem("deliveredOrders");
      const existingOrders = stored ? JSON.parse(stored) : [];
      const updatedDeliveredOrders = [deliveredOrder, ...existingOrders];
      localStorage.setItem("deliveredOrders", JSON.stringify(updatedDeliveredOrders));

      // Dispatch custom event to notify Delivered page if it's open
      window.dispatchEvent(
        new CustomEvent("newDelivery", { detail: deliveredOrder })
      );

      const paymentLabels = {
        cash: "Nakit",
        card: "Kart",
        debt: "Veresiye",
      };

      toast.success(
        `✓ Sipariş teslim edildi! ${paymentLabels[paymentDialog.paymentMethod]} - ₺${finalAmount.toLocaleString()}`
      );

      setPaymentDialog({
        isOpen: false,
        orderId: null,
        paymentMethod: null,
        order: null,
      });
    }
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white px-6 py-8 shadow-2xl">
        <h1 className="text-3xl font-bold mb-2">Aktif Siparişler</h1>
        <p className="text-base opacity-95 font-medium">{orders.length} sipariş bekliyor</p>
      </div>

      {/* Orders List */}
      <div className="px-5 py-6 pb-32">
        {orders.length > 0 ? (
          orders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onPayment={handlePaymentClick}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 px-5">
            <div className="bg-white rounded-[32px] shadow-2xl p-10 text-center border-2 border-gray-100">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <Sparkles className="w-12 h-12 text-white" strokeWidth={2.5} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Harika İş!
              </h2>
              <p className="text-lg text-gray-600">
                Tüm siparişler tamamlandı
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Payment Confirmation Dialog */}
      {paymentDialog.order && paymentDialog.paymentMethod && (
        <PaymentConfirmDialog
          isOpen={paymentDialog.isOpen}
          onClose={() =>
            setPaymentDialog({
              isOpen: false,
              orderId: null,
              paymentMethod: null,
              order: null,
            })
          }
          onConfirm={handlePaymentConfirm}
          paymentMethod={paymentDialog.paymentMethod}
          orderDetails={{
            customerName: paymentDialog.order.customerName,
            items: paymentDialog.order.items,
          }}
        />
      )}
    </div>
  );
}