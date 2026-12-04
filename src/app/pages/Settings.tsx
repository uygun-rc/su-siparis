import { useState } from "react";
import { Save, Sparkles, PhoneCall } from "lucide-react";
import { toast } from "sonner";
import { PRODUCTS, ProductType } from "../types/products";

export function Settings() {
  const [prices, setPrices] = useState(PRODUCTS);
  const [tempPrices, setTempPrices] = useState(PRODUCTS);

  const handleSave = () => {
    setPrices(tempPrices);
    toast.success("Fiyatlar başarıyla güncellendi! 🎉");
  };

  const hasChanges = Object.keys(PRODUCTS).some(
    (key) =>
      tempPrices[key as ProductType].price !== prices[key as ProductType].price
  );

  const updatePrice = (type: ProductType, newPrice: number) => {
    setTempPrices({
      ...tempPrices,
      [type]: {
        ...tempPrices[type],
        price: Math.max(0, newPrice),
      },
    });
  };

  const applyPriceIncrease = (amount: number) => {
    const updated = { ...tempPrices };
    Object.keys(updated).forEach((key) => {
      const type = key as ProductType;
      updated[type] = {
        ...updated[type],
        price: updated[type].price + amount,
      };
    });
    setTempPrices(updated);
  };

  // Çağrı simülasyonu fonksiyonu (LocalStorage düzeltmesi eklendi)
  const simulateIncomingCall = () => {
    const fakeCustomer = {
      id: `sim_call_${Date.now()}`,
      customerName: "Ahmet Yılmaz (Test Araması)",
      phoneNumber: "0532 123 4567",
      address: "Atatürk Mah. Lale Sok. No:5 D:12, Kadıköy",
      time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      items: [
        { productType: "19L_DAMACANA" as ProductType, brand: "SakaSu" as "SakaSu" | "ÇamSu", quantity: 2 }
      ]
    };

    // 1. Olası açık sekmeler için Event fırlat (Opsiyonel ama dursun)
    window.dispatchEvent(
      new CustomEvent("newOrder", { detail: fakeCustomer })
    );

    // 2. DÜZELTME: Doğrudan LocalStorage'a kaydet (Asıl çözümü sağlayan kısım)
    const stored = localStorage.getItem("activeOrders");
    const existingOrders = stored ? JSON.parse(stored) : [];
    const updatedOrders = [fakeCustomer, ...existingOrders];
    localStorage.setItem("activeOrders", JSON.stringify(updatedOrders));

    toast.success("📞 Çağrı yakalandı! Siparişlere başarıyla eklendi.", {
      style: { background: '#f97316', color: 'white', border: 'none' }
    });
  };

  return (
    // Diğer sayfalarla birebir aynı ana arka plan
    <div className="min-h-full bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50">
      
      {/* Diğer sayfalarla birebir aynı düz header */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white px-6 py-8 shadow-2xl">
        <h1 className="text-3xl font-bold mb-2">Ayarlar</h1>
        <p className="text-base opacity-95 font-medium">Fiyat Yönetimi</p>
      </div>

      {/* Diğer sayfalarla birebir aynı iç boşluklar */}
      <div className="px-5 py-6 pb-32 space-y-5">
        
        {/* Fiyat Ayar Kartları */}
        <div className="space-y-4">
          {Object.values(tempPrices).map((product) => (
            <div
              key={product.type}
              className="bg-white rounded-3xl shadow-sm p-6 border border-gray-100 flex flex-col gap-4"
            >
              <div className="flex items-center gap-3">
                <span className="text-4xl">{product.emoji}</span>
                <div>
                  <p className="text-xl font-bold text-gray-900">
                    {product.name}
                  </p>
                  <p className="text-sm text-gray-500 font-medium">
                    Güncel: ₺{prices[product.type].price}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => updatePrice(product.type, product.price - 5)}
                  className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-2xl font-bold text-2xl text-gray-700 active:scale-95 transition-all flex items-center justify-center"
                >
                  -
                </button>
                <div className="flex-1 flex items-center justify-center bg-gray-50 border-2 border-gray-100 rounded-2xl py-2">
                  <span className="text-xl font-bold text-gray-400 mr-1">₺</span>
                  <input
                    type="number"
                    value={product.price}
                    onChange={(e) =>
                      updatePrice(
                        product.type,
                        Math.max(0, parseInt(e.target.value) || 0)
                      )
                    }
                    min="0"
                    step="5"
                    className="w-16 text-center text-2xl font-bold text-gray-900 bg-transparent focus:outline-none"
                  />
                </div>
                <button
                  onClick={() => updatePrice(product.type, product.price + 5)}
                  className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-2xl font-bold text-2xl text-gray-700 active:scale-95 transition-all flex items-center justify-center"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Hızlı Zam Ayarları */}
        <div className="bg-white rounded-3xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-indigo-500" strokeWidth={2.5} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">
              Hızlı Zam Ayarları
            </h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => applyPriceIncrease(5)}
              className="bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white py-3 rounded-xl text-base font-bold transition-all active:scale-95"
            >
              +₺5
            </button>
            <button
              onClick={() => applyPriceIncrease(10)}
              className="bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white py-3 rounded-xl text-base font-bold transition-all active:scale-95"
            >
              +₺10
            </button>
            <button
              onClick={() => applyPriceIncrease(15)}
              className="bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white py-3 rounded-xl text-base font-bold transition-all active:scale-95"
            >
              +₺15
            </button>
          </div>
        </div>

        {/* Kaydet Butonu */}
        {hasChanges && (
          <button
            onClick={handleSave}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl text-lg font-bold shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <Save className="w-6 h-6" strokeWidth={2.5} />
            Değişiklikleri Kaydet
          </button>
        )}

        {/* --- YENİ EKLENEN ÇAĞRI SİMÜLASYON BUTONU --- */}
        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl shadow-sm p-6 border border-orange-100 mt-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <PhoneCall className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-lg font-bold text-orange-900">
              Sistem Testi
            </h3>
          </div>
          <button
            onClick={simulateIncomingCall}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-4 rounded-2xl text-lg font-bold shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            "Ahmet Yılmaz" Arıyor Gibi Yap
          </button>
          <p className="text-xs text-orange-700 mt-3 text-center opacity-80">
            Bu buton telefonun çalmasını simüle eder. Bastıktan sonra "Siparişler" sekmesini kontrol edin.
          </p>
        </div>
        {/* --- YENİ EKLENEN BUTON BİTİŞ --- */}

      </div>
    </div>
  );
}