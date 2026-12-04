import { X, Plus, Minus, Users } from "lucide-react";
import { useState } from "react";
import { OrderItem, PRODUCTS, ProductType } from "../types/products";
import { toast } from "sonner";

interface AddCustomerDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd?: (customer: {
    name: string;
    phoneNumber: string;
    address: string;
    defaultItems: OrderItem[];
  }) => void; // onAdd opsiyonel yapıldı çünkü Customers.tsx'te geçici olarak yok
}

export function AddCustomerDialog({
  isOpen,
  onClose,
  onAdd,
}: AddCustomerDialogProps) {
  const [mode, setMode] = useState<"single" | "bulk">("single");
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const [items, setItems] = useState<OrderItem[]>([
    {
      productType: "19L_DAMACANA",
      brand: "SakaSu",
      quantity: 1,
    },
  ]);
  const [bulkText, setBulkText] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && phoneNumber && address && items.length > 0) {
      // Eğer onAdd fonksiyonu geçildiyse çalıştır (şu an sadece UI için olabilir)
      if (onAdd) {
        onAdd({ name, phoneNumber, address, defaultItems: items });
      }
      
      // Formu sıfırla
      setName("");
      setPhoneNumber("");
      setAddress("");
      setItems([
        {
          productType: "19L_DAMACANA",
          brand: "SakaSu",
          quantity: 1,
        },
      ]);
      toast.success("✓ Müşteri eklendi!");
      onClose();
    }
  };

  const handleBulkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkText.trim()) return;

    const lines = bulkText.split("\n").filter((line) => line.trim());
    let successCount = 0;

    lines.forEach((line) => {
      const parts = line.split("|").map((part) => part.trim());
      if (parts.length >= 3) {
        const [parsedName, phone, addr] = parts;
        if (parsedName && phone && addr) {
          if (onAdd) {
            onAdd({
              name: parsedName,
              phoneNumber: phone,
              address: addr,
              defaultItems: [
                { productType: "19L_DAMACANA", brand: "SakaSu", quantity: 1 },
              ],
            });
          }
          successCount++;
        }
      }
    });

    if (successCount > 0) {
      toast.success(`✓ ${successCount} müşteri toplu olarak eklendi!`);
      setBulkText("");
      onClose();
    } else {
      toast.error("Geçerli müşteri bulunamadı. Format: Ad | Telefon | Adres");
    }
  };

  const addProduct = () => {
    setItems([
      ...items,
      {
        productType: "19L_DAMACANA",
        brand: "SakaSu",
        quantity: 1,
      },
    ]);
  };

  const removeProduct = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const updateItem = (index: number, updates: Partial<OrderItem>) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], ...updates };
    setItems(newItems);
  };

  return (
    // DÜZELTME 1: z-[999] eklendi ve flex-col yapısına geçildi (Ödeme ekranındaki gibi)
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[999] flex flex-col justify-end sm:justify-center p-0 sm:p-5">
      
      {/* DÜZELTME 2: max-h-[90vh] sınırlandırıldı ve margin auto eklendi */}
      <div className="bg-white rounded-t-[32px] sm:rounded-[32px] shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col mt-auto sm:mt-0">
        
        {/* Header - Sabit başlık */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-6 flex items-center justify-between rounded-t-[32px] shadow-md z-10 flex-shrink-0">
          <h2 className="text-2xl font-bold">Yeni Müşteri Ekle</h2>
          <button
            onClick={onClose}
            className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-white/20 transition-all duration-300 active:scale-95"
          >
            <X className="w-7 h-7" strokeWidth={2.5} />
          </button>
        </div>

        {/* Kaydırılabilir İçerik Alanı (overflow-y-auto eklendi, pb artırıldı) */}
        <div className="overflow-y-auto flex-1 pb-10">
          
          {/* Mode Toggle */}
          <div className="px-6 pt-6">
            <div className="grid grid-cols-2 gap-3 bg-gray-100 rounded-[20px] p-2">
              <button
                type="button"
                onClick={() => setMode("single")}
                className={`py-4 rounded-[16px] text-base font-bold transition-all duration-300 ${
                  mode === "single"
                    ? "bg-white text-blue-600 shadow-lg"
                    : "text-gray-600"
                }`}
              >
                Tekli Ekle
              </button>
              <button
                type="button"
                onClick={() => setMode("bulk")}
                className={`py-4 rounded-[16px] text-base font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                  mode === "bulk"
                    ? "bg-white text-blue-600 shadow-lg"
                    : "text-gray-600"
                }`}
              >
                <Users className="w-5 h-5" />
                Toplu Ekle
              </button>
            </div>
          </div>

          {/* Single Mode Form */}
          {mode === "single" && (
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Name */}
              <div>
                <label className="block text-base font-bold text-gray-700 mb-3">
                  Müşteri Adı *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Örn: Ahmet Yılmaz"
                  required
                  className="w-full px-5 py-4 text-lg border-2 border-gray-300 rounded-[20px] focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-300"
                />
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-base font-bold text-gray-700 mb-3">
                  Telefon Numarası *
                </label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="0532 123 4567"
                  required
                  className="w-full px-5 py-4 text-lg border-2 border-gray-300 rounded-[20px] focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-300"
                />
              </div>

              {/* Address */}
              <div>
                <label className="block text-base font-bold text-gray-700 mb-3">
                  Adres *
                </label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Örn: Atatürk Mah. Çiçek Sok. No: 42, Kadıköy"
                  required
                  rows={3}
                  className="w-full px-5 py-4 text-lg border-2 border-gray-300 rounded-[20px] focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-300 resize-none"
                />
              </div>

              {/* Products */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-base font-bold text-gray-700">
                    Varsayılan Ürünler *
                  </label>
                  <button
                    type="button"
                    onClick={addProduct}
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95"
                  >
                    <Plus className="w-4 h-4" />
                    Ürün Ekle
                  </button>
                </div>

                <div className="space-y-4">
                  {items.map((item, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-[20px] p-4 border-2 border-gray-200"
                    >
                      <select
                        value={item.productType}
                        onChange={(e) =>
                          updateItem(index, {
                            productType: e.target.value as ProductType,
                          })
                        }
                        className="w-full px-4 py-3 text-base font-bold border-2 border-gray-300 rounded-[16px] focus:outline-none focus:border-blue-400 mb-3 bg-white"
                      >
                        {Object.values(PRODUCTS).map((product) => (
                          <option key={product.type} value={product.type}>
                            {product.emoji} {product.name}
                          </option>
                        ))}
                      </select>

                      <div className="grid grid-cols-2 gap-3 mb-3">
                        <button
                          type="button"
                          onClick={() => updateItem(index, { brand: "SakaSu" })}
                          className={`py-3 rounded-[16px] text-base font-bold transition-all duration-300 ${
                            item.brand === "SakaSu"
                              ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg"
                              : "bg-white text-gray-700 border-2 border-gray-300"
                          }`}
                        >
                          SakaSu
                        </button>
                        <button
                          type="button"
                          onClick={() => updateItem(index, { brand: "ÇamSu" })}
                          className={`py-3 rounded-[16px] text-base font-bold transition-all duration-300 ${
                            item.brand === "ÇamSu"
                              ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg"
                              : "bg-white text-gray-700 border-2 border-gray-300"
                          }`}
                        >
                          ÇamSu
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            updateItem(index, {
                              quantity: Math.max(1, item.quantity - 1),
                            })
                          }
                          className="w-12 h-12 bg-white hover:bg-gray-100 border-2 border-gray-300 rounded-[16px] font-bold transition-all duration-300 active:scale-95 flex items-center justify-center"
                        >
                          <Minus className="w-5 h-5" />
                        </button>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) =>
                            updateItem(index, {
                              quantity: Math.max(1, parseInt(e.target.value) || 1),
                            })
                          }
                          min="1"
                          className="flex-1 px-4 py-3 text-center text-lg font-bold border-2 border-gray-300 rounded-[16px] focus:outline-none focus:border-blue-400 bg-white"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateItem(index, { quantity: item.quantity + 1 })
                          }
                          className="w-12 h-12 bg-white hover:bg-gray-100 border-2 border-gray-300 rounded-[16px] font-bold transition-all duration-300 active:scale-95 flex items-center justify-center"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                        {items.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeProduct(index)}
                            className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-[16px] font-bold transition-all duration-300 active:scale-95 flex items-center justify-center shadow-lg"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-6 rounded-[24px] text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 active:scale-[0.98] min-h-[72px] mt-4"
              >
                Müşteri Ekle
              </button>
            </form>
          )}

          {/* Bulk Mode Form */}
          {mode === "bulk" && (
            <form onSubmit={handleBulkSubmit} className="p-6 space-y-5">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-[20px] p-5 border-2 border-blue-200">
                <h3 className="text-base font-bold text-gray-900 mb-3">
                  📋 Toplu Ekleme Formatı
                </h3>
                <p className="text-sm text-gray-700 mb-3">
                  Her satıra bir müşteri ekleyin. Format:
                </p>
                <code className="block bg-white px-4 py-3 rounded-[16px] text-sm font-mono text-gray-800 mb-3">
                  Ad Soyad | Telefon | Adres
                </code>
                <p className="text-sm text-gray-600 mb-2">
                  <strong>Örnek:</strong>
                </p>
                <code className="block bg-white px-4 py-3 rounded-[16px] text-xs font-mono text-gray-800 leading-relaxed">
                  Ahmet Yılmaz | 0532 123 4567 | Atatürk Mah. No: 42, Kadıköy<br />
                  Ayşe Demir | 0541 987 6543 | Bağdat Cad. No: 156, Maltepe
                </code>
              </div>

              <div>
                <label className="block text-base font-bold text-gray-700 mb-3">
                  Müşteri Listesi *
                </label>
                <textarea
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                  placeholder="Ahmet Yılmaz | 0532 123 4567 | Atatürk Mah. No: 42, Kadıköy"
                  required
                  rows={10}
                  className="w-full px-5 py-4 text-base font-mono border-2 border-gray-300 rounded-[20px] focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-300 resize-none"
                />
                <p className="text-sm text-gray-500 mt-3 font-medium">
                  {bulkText.split("\n").filter((line) => line.trim()).length} satır
                </p>
              </div>

              <div className="bg-amber-50 rounded-[20px] p-4 border-2 border-amber-200">
                <p className="text-sm text-amber-800">
                  <strong>Not:</strong> Toplu eklenen müşterilere varsayılan olarak "1x 19L Damacana (SakaSu)" atanacaktır. Daha sonra düzenleyebilirsiniz.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-6 rounded-[24px] text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 active:scale-[0.98] min-h-[72px] flex items-center justify-center gap-3 mt-4"
              >
                <Users className="w-7 h-7" />
                Toplu Ekle
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}