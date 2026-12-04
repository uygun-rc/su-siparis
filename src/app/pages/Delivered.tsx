import { useState, useEffect } from "react";
import { DeliveredOrder } from "../types/delivered";
import { PRODUCTS } from "../types/products";
import { CheckCircle2, Calendar, Droplet, Package } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

export function Delivered() {
  const [deliveredOrders, setDeliveredOrders] = useState<DeliveredOrder[]>([]);
  const [filter, setFilter] = useState<"all" | "today" | "week" | "month">("all");

  // Load delivered orders from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("deliveredOrders");
    if (stored) {
      const parsed = JSON.parse(stored);
      // Convert string dates back to Date objects
      const orders = parsed.map((order: any) => ({
        ...order,
        deliveredAt: new Date(order.deliveredAt),
      }));
      setDeliveredOrders(orders);
    }
  }, []);

  // Listen for new deliveries
  useEffect(() => {
    const handleNewDelivery = (event: CustomEvent<DeliveredOrder>) => {
      const newOrder = {
        ...event.detail,
        deliveredAt: new Date(event.detail.deliveredAt),
      };
      setDeliveredOrders((prev) => [newOrder, ...prev]);
    };

    window.addEventListener("newDelivery" as any, handleNewDelivery as any);
    return () => {
      window.removeEventListener("newDelivery" as any, handleNewDelivery as any);
    };
  }, []);

  const filterOrders = (orders: DeliveredOrder[]) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    switch (filter) {
      case "today":
        return orders.filter((order) => order.deliveredAt >= today);
      case "week":
        return orders.filter((order) => order.deliveredAt >= weekAgo);
      case "month":
        return orders.filter((order) => order.deliveredAt >= monthAgo);
      default:
        return orders;
    }
  };

  const filteredOrders = filterOrders(deliveredOrders);

  const getTotalRevenue = () => {
    return filteredOrders.reduce((sum, order) => sum + order.paidAmount, 0);
  };

  const paymentMethodLabels = {
    cash: "💵 Nakit",
    card: "💳 Kart",
    debt: "📝 Veresiye",
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return `Bugün ${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`;
    } else if (date.toDateString() === yesterday.toDateString()) {
      return `Dün ${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`;
    } else {
      return `${date.getDate().toString().padStart(2, "0")}.${(date.getMonth() + 1).toString().padStart(2, "0")}.${date.getFullYear()} ${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`;
    }
  };

  return (
    // Diğer sayfalarla aynı yapı, sadece yeşil tonları
    <div className="min-h-full bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      
      {/* Diğer sayfalarla aynı düz header, yeşil renk */}
      <div className="bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 text-white px-6 py-8 shadow-2xl">
        <h1 className="text-3xl font-bold mb-2">Teslim Edilenler</h1>
        <p className="text-base opacity-95 font-medium">
          {filteredOrders.length} sipariş teslim edildi
        </p>
        {filteredOrders.length > 0 && (
          <div className="mt-4 bg-white/20 backdrop-blur-sm rounded-2xl p-4 flex justify-between items-center">
             <div>
                <p className="text-sm opacity-90 mb-1">Toplam Gelir</p>
                <p className="text-2xl font-bold">₺{getTotalRevenue().toLocaleString()}</p>
             </div>
             <CheckCircle2 className="w-8 h-8 opacity-80" />
          </div>
        )}
      </div>

      {/* Ortak iç boşluklar (px-5 py-6 pb-32) */}
      <div className="px-5 py-6 pb-32 space-y-5">
        
        {/* Filter Tabs - Daha sade, diğer arama/buton yapılarına uygun */}
        <Tabs value={filter} onValueChange={(v) => setFilter(v as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-4 h-auto bg-white rounded-2xl p-1.5 shadow-sm border border-gray-100">
            <TabsTrigger
              value="all"
              className="rounded-xl text-sm font-bold py-3 data-[state=active]:bg-gradient-to-br data-[state=active]:from-emerald-500 data-[state=active]:to-green-600 data-[state=active]:text-white data-[state=active]:shadow-md"
            >
              Tümü
            </TabsTrigger>
            <TabsTrigger
              value="today"
              className="rounded-xl text-sm font-bold py-3 data-[state=active]:bg-gradient-to-br data-[state=active]:from-emerald-500 data-[state=active]:to-green-600 data-[state=active]:text-white data-[state=active]:shadow-md"
            >
              Bugün
            </TabsTrigger>
            <TabsTrigger
              value="week"
              className="rounded-xl text-sm font-bold py-3 data-[state=active]:bg-gradient-to-br data-[state=active]:from-emerald-500 data-[state=active]:to-green-600 data-[state=active]:text-white data-[state=active]:shadow-md"
            >
              Hafta
            </TabsTrigger>
            <TabsTrigger
              value="month"
              className="rounded-xl text-sm font-bold py-3 data-[state=active]:bg-gradient-to-br data-[state=active]:from-emerald-500 data-[state=active]:to-green-600 data-[state=active]:text-white data-[state=active]:shadow-md"
            >
              Ay
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-3xl shadow-sm border border-gray-100 p-5 flex flex-col gap-4"
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {order.customerName}
                    </h3>
                    <div className="flex items-center gap-1.5 text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        {formatDate(order.deliveredAt)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-xl border border-emerald-100">
                    <CheckCircle2 className="w-4 h-4" strokeWidth={2.5} />
                    <span className="text-xs font-bold">Teslim</span>
                  </div>
                </div>

                {/* Products */}
                <div className="space-y-2">
                  {order.items.map((item, index) => {
                    const product = PRODUCTS[item.productType];
                    const itemTotal = product.price * item.quantity;
                    return (
                      <div
                        key={index}
                        className="flex items-center justify-between bg-gray-50 rounded-2xl p-3"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{product.emoji}</span>
                          <div>
                            <p className="text-sm font-bold text-gray-900">
                              {product.name}
                            </p>
                            <p className="text-xs font-medium text-gray-500">
                              {item.brand} · {item.quantity}x
                            </p>
                          </div>
                        </div>
                        <span className="text-sm font-bold text-gray-900">
                          ₺{itemTotal}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Payment Info */}
                <div className="flex justify-between items-center bg-emerald-600 text-white rounded-2xl p-4 shadow-sm">
                  <div className="flex flex-col">
                    <p className="text-xs opacity-90 mb-0.5">Ödenen</p>
                    <p className="text-xl font-bold">₺{order.paidAmount.toLocaleString()}</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl px-3 py-1.5">
                    <span className="text-sm font-bold">
                      {paymentMethodLabels[order.paymentMethod]}
                    </span>
                  </div>
                </div>

                {/* Notes */}
                {order.notes && (
                  <div className="bg-orange-50 rounded-xl p-3 border border-orange-100">
                    <p className="text-xs font-bold text-orange-800 mb-1">Not:</p>
                    <p className="text-sm text-orange-900">{order.notes}</p>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="bg-white rounded-3xl shadow-sm p-8 border border-gray-100 text-center">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-emerald-500" strokeWidth={2.5} />
              </div>
              <h2 className="text-lg font-bold text-gray-900 mb-2">
                Henüz Teslim Yok
              </h2>
              <p className="text-sm text-gray-500 font-medium">
                {filter === "all"
                  ? "Bugün teslim edilen sipariş bulunmuyor."
                  : "Bu filtreye uygun teslimat yok."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}