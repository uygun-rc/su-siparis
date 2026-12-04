import { Phone, Droplet, Package, MapPin } from "lucide-react";
import { OrderItem, PRODUCTS } from "../types/products";

export interface Order {
  id: string;
  customerName: string;
  phoneNumber: string;
  address: string;
  time: string;
  items: OrderItem[];
}

interface OrderCardProps {
  order: Order;
  onPayment: (orderId: string, paymentMethod: "cash" | "card" | "debt") => void;
}

export function OrderCard({ order, onPayment }: OrderCardProps) {
  const calculateTotal = () => {
    return order.items.reduce((total, item) => {
      const product = PRODUCTS[item.productType];
      return total + product.price * item.quantity;
    }, 0);
  };

  const totalAmount = calculateTotal();

  return (
    <div className="bg-white rounded-[24px] shadow-xl border-2 border-gray-100 p-6 mb-5 hover:shadow-2xl hover:border-cyan-300 transition-all duration-300">
      {/* Customer Info */}
      <div className="mb-5">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-2xl font-bold text-gray-900">
            {order.customerName}
          </h3>
          <div className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-full shadow-lg">
            <Package className="w-5 h-5" strokeWidth={2.5} />
            <span className="text-sm font-bold">{order.items.length} ürün</span>
          </div>
        </div>
        
        <a
          href={`tel:${order.phoneNumber}`}
          className="flex items-center gap-3 mb-4 text-cyan-600 hover:text-cyan-700 transition-colors min-h-[56px] bg-cyan-50 rounded-[20px] px-4 py-3 active:scale-[0.98] active:bg-cyan-100"
        >
          <Phone className="w-6 h-6" strokeWidth={2.5} />
          <span className="text-lg font-bold">
            {order.phoneNumber}
          </span>
        </a>

        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-[20px] p-4 border-2 border-gray-200 mb-4">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" strokeWidth={2.5} />
            <p className="text-base font-medium text-gray-700 leading-relaxed">
              {order.address}
            </p>
          </div>
        </div>

        {/* Products List */}
        <div className="space-y-3 mb-4">
          {order.items.map((item, index) => {
            const product = PRODUCTS[item.productType];
            const itemTotal = product.price * item.quantity;
            return (
              <div
                key={index}
                className="flex items-center justify-between bg-gradient-to-r from-white to-gray-50 rounded-[20px] p-4 border-2 border-gray-200 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{product.emoji}</span>
                  <div>
                    <p className="text-base font-bold text-gray-900">
                      {product.name}
                    </p>
                    <div className="flex items-center gap-2">
                      <Droplet className="w-4 h-4 text-cyan-500" />
                      <p className="text-sm font-semibold text-gray-600">
                        {item.brand} · {item.quantity}x · ₺{product.price}
                      </p>
                    </div>
                  </div>
                </div>
                <span className="text-lg font-bold text-gray-900 bg-white rounded-[16px] px-4 py-2 shadow-md border-2 border-gray-200">
                  ₺{itemTotal}
                </span>
              </div>
            );
          })}
        </div>

        {/* Total Amount */}
        <div className="bg-gradient-to-br from-cyan-500 to-blue-500 text-white rounded-[20px] p-5 mb-4 shadow-xl">
          <div className="flex justify-between items-center">
            <p className="text-base font-bold opacity-95">Toplam Tutar</p>
            <p className="text-4xl font-bold">₺{totalAmount.toLocaleString()}</p>
          </div>
        </div>

        <p className="text-sm text-gray-500 font-medium">🕐 {order.time}</p>
      </div>

      {/* Payment Buttons */}
      <div className="grid grid-cols-3 gap-3">
        <button
          onClick={() => onPayment(order.id, "cash")}
          className="bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-[20px] py-4 text-base font-bold shadow-xl hover:shadow-2xl transition-all duration-300 active:scale-[0.96] min-h-[64px]"
        >
          💵 Nakit
        </button>
        <button
          onClick={() => onPayment(order.id, "card")}
          className="bg-gradient-to-br from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-[20px] py-4 text-base font-bold shadow-xl hover:shadow-2xl transition-all duration-300 active:scale-[0.96] min-h-[64px]"
        >
          💳 Kart
        </button>
        <button
          onClick={() => onPayment(order.id, "debt")}
          className="bg-gradient-to-br from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-[20px] py-4 text-base font-bold shadow-xl hover:shadow-2xl transition-all duration-300 active:scale-[0.96] min-h-[64px]"
        >
          📝 Veresiye
        </button>
      </div>
    </div>
  );
}
