import { X } from "lucide-react";
import { useState } from "react";
import { PRODUCTS, ProductType } from "../types/products";

interface PaymentConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (finalAmount: number, notes: string) => void;
  paymentMethod: "cash" | "card" | "debt";
  orderDetails: {
    customerName: string;
    items: Array<{
      productType: ProductType;
      brand: "SakaSu" | "ÇamSu";
      quantity: number;
    }>;
  };
}

export function PaymentConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  paymentMethod,
  orderDetails,
}: PaymentConfirmDialogProps) {
  if (!isOpen) return null;

  const calculateTotal = () => {
    return orderDetails.items.reduce((total, item) => {
      const product = PRODUCTS[item.productType];
      return total + product.price * item.quantity;
    }, 0);
  };

  const initialTotal = calculateTotal();
  const [customAmount, setCustomAmount] = useState(initialTotal);
  const [notes, setNotes] = useState("");

  const paymentLabels = {
    cash: { label: "Nakit", emoji: "💵", gradient: "from-emerald-500 to-green-600" },
    card: { label: "Kart", emoji: "💳", gradient: "from-blue-500 to-indigo-600" },
    debt: { label: "Veresiye", emoji: "📝", gradient: "from-amber-500 to-orange-600" },
  };

  const payment = paymentLabels[paymentMethod];
  const discount = initialTotal - customAmount;

  const handleConfirm = () => {
    onConfirm(customAmount, notes);
    setNotes("");
    setCustomAmount(initialTotal);
  };

  const applyDiscount = (amount: number) => {
    setCustomAmount(Math.max(0, customAmount - amount));
  };

  const applyPercentageDiscount = (percentage: number) => {
    const discountAmount = (initialTotal * percentage) / 100;
    setCustomAmount(Math.max(0, initialTotal - discountAmount));
  };

  return (
    // DÜZELTME 1: z-index artırıldı (z-[999]) ve padding-bottom eklendi (pb-20). 
    // Bu sayede modal alt menünün üstünde kalacak ve altta kaydırma boşluğu olacak.
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[999] flex flex-col justify-end sm:justify-center p-0 sm:p-5">
      
      {/* DÜZELTME 2: max-h-[90vh] ile yüksekliği sınırlandırdık ve pb-safe ile alttan ekstra boşluk verdik */}
      <div className="bg-white rounded-t-[32px] sm:rounded-[32px] shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col mt-auto sm:mt-0">
        
        {/* Header - Sabit (Sticky yerine flex yapısına uygun) */}
        <div className={`bg-gradient-to-r ${payment.gradient} text-white px-6 py-6 flex items-center justify-between rounded-t-[32px] shadow-md z-10 flex-shrink-0`}>
          <div>
            <h2 className="text-2xl font-bold">Ödeme Onayı</h2>
            <p className="text-base opacity-95 mt-1">
              {payment.emoji} {payment.label}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-white/20 transition-all duration-300 active:scale-95"
          >
            <X className="w-7 h-7" strokeWidth={2.5} />
          </button>
        </div>

        {/* İçerik Alanı - Kaydırılabilir (overflow-y-auto) */}
        <div className="p-6 space-y-5 overflow-y-auto pb-24 sm:pb-6 flex-1">
          {/* Customer Name */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-[20px] p-5 border-2 border-gray-200">
            <p className="text-sm font-bold text-gray-600 mb-2">Müşteri</p>
            <p className="text-xl font-bold text-gray-900">
              {orderDetails.customerName}
            </p>
          </div>

          {/* Order Items */}
          <div>
            <p className="text-base font-bold text-gray-700 mb-3">Sipariş Detayları</p>
            <div className="space-y-3">
              {orderDetails.items.map((item, index) => {
                const product = PRODUCTS[item.productType];
                const itemTotal = product.price * item.quantity;

                return (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-white border-2 border-gray-200 rounded-[20px] p-4 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{product.emoji}</span>
                      <div>
                        <p className="text-base font-bold text-gray-900">
                          {product.name}
                        </p>
                        <p className="text-sm text-gray-600 font-medium">
                          {item.brand} · {item.quantity}x · ₺{product.price}
                        </p>
                      </div>
                    </div>
                    <p className="text-lg font-bold text-gray-900">
                      ₺{itemTotal}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Original Total */}
          <div className="bg-gradient-to-br from-gray-100 to-gray-50 rounded-[20px] p-5 border-2 border-gray-200">
            <div className="flex justify-between items-center">
              <p className="text-base font-bold text-gray-700">Ara Toplam</p>
              <p className="text-2xl font-bold text-gray-900">
                ₺{initialTotal.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Quick Discounts */}
          <div>
            <p className="text-base font-bold text-gray-700 mb-3">Hızlı İndirim</p>
            <div className="grid grid-cols-3 gap-3 mb-3">
              <button
                type="button"
                onClick={() => applyPercentageDiscount(5)}
                className="bg-gradient-to-br from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700 text-white py-4 rounded-[16px] text-base font-bold shadow-lg transition-all duration-300 active:scale-[0.96] min-h-[56px]"
              >
                -5%
              </button>
              <button
                type="button"
                onClick={() => applyPercentageDiscount(10)}
                className="bg-gradient-to-br from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700 text-white py-4 rounded-[16px] text-base font-bold shadow-lg transition-all duration-300 active:scale-[0.96] min-h-[56px]"
              >
                -10%
              </button>
              <button
                type="button"
                onClick={() => applyPercentageDiscount(15)}
                className="bg-gradient-to-br from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700 text-white py-4 rounded-[16px] text-base font-bold shadow-lg transition-all duration-300 active:scale-[0.96] min-h-[56px]"
              >
                -15%
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => applyDiscount(5)}
                className="bg-gradient-to-br from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white py-4 rounded-[16px] text-base font-bold shadow-lg transition-all duration-300 active:scale-[0.96] min-h-[56px]"
              >
                -₺5
              </button>
              <button
                type="button"
                onClick={() => applyDiscount(10)}
                className="bg-gradient-to-br from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white py-4 rounded-[16px] text-base font-bold shadow-lg transition-all duration-300 active:scale-[0.96] min-h-[56px]"
              >
                -₺10
              </button>
              <button
                type="button"
                onClick={() => setCustomAmount(initialTotal)}
                className="bg-gradient-to-br from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white py-4 rounded-[16px] text-base font-bold shadow-lg transition-all duration-300 active:scale-[0.96] min-h-[56px]"
              >
                Sıfırla
              </button>
            </div>
          </div>

          {/* Custom Amount */}
          <div>
            <p className="text-base font-bold text-gray-700 mb-3">
              Tahsil Edilecek Tutar
            </p>
            <div className="flex items-center justify-center bg-gradient-to-br from-gray-50 to-white border-4 border-cyan-400 rounded-[24px] py-6 shadow-xl">
              <span className="text-4xl font-bold text-gray-900">₺</span>
              <input
                type="number"
                value={customAmount}
                onChange={(e) =>
                  setCustomAmount(Math.max(0, parseInt(e.target.value) || 0))
                }
                min="0"
                className="w-40 text-center text-4xl font-bold text-gray-900 bg-transparent focus:outline-none"
              />
            </div>
            {discount !== 0 && (
              <p className="text-base font-bold text-center mt-3">
                {discount > 0 ? (
                  <span className="text-emerald-600">
                    ✓ ₺{discount} indirim uygulandı
                  </span>
                ) : (
                  <span className="text-orange-600">
                    ⚠ ₺{Math.abs(discount)} fazla
                  </span>
                )}
              </p>
            )}
          </div>

          {/* Notes */}
          <div>
            <p className="text-base font-bold text-gray-700 mb-3">
              Not (Opsiyonel)
            </p>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="İndirim nedeni, özel durumlar vb."
              rows={3}
              className="w-full px-5 py-4 text-base border-2 border-gray-300 rounded-[20px] focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100 transition-all duration-300 resize-none"
            />
          </div>

          {/* DÜZELTME 3: Buton artık en altta rahatça görünecek. */}
          <button
            onClick={handleConfirm}
            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white py-6 rounded-[24px] text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 active:scale-[0.98] min-h-[72px] mb-4"
          >
            ✓ Ödemeyi Onayla - ₺{customAmount.toLocaleString()}
          </button>
        </div>
      </div>
    </div>
  );
}