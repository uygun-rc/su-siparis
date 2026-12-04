import { useState } from "react";
import { Search, Plus, MapPin, AlertCircle } from "lucide-react";
import { AddCustomerDialog } from "../components/AddCustomerDialog"; 

const Customers = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className="min-h-full bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 flex flex-col relative">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white px-6 py-8 shadow-2xl z-10">
        <h1 className="text-3xl font-bold mb-2">Müşteri Rehberi</h1>
        <p className="text-base opacity-95 font-medium">42 kayıtlı müşteri</p>
      </div>

      {/* İçerik Listesi */}
      <div className="px-5 py-6 pb-32 space-y-5 flex-1">
        
        {/* Arama Çubuğu */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-6 w-6 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg font-medium"
            placeholder="İsim veya telefon ara..."
          />
        </div>

        {/* Müşteri Kartı 1 */}
        <div className="bg-white rounded-3xl shadow-sm p-6 border border-gray-100 flex flex-col gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Ahmet Yılmaz</h2>
            <div className="flex items-center text-gray-600 mt-2 bg-slate-50 p-3 rounded-xl">
              <MapPin className="h-6 w-6 mr-3 text-blue-500 flex-shrink-0" />
              <span className="text-base font-medium">Atatürk Mah. Lale Sok. No:5 D:12, Kadıköy</span>
            </div>
          </div>
          
          <div className="bg-orange-50 border border-orange-100 px-4 py-2 rounded-xl flex items-center self-start">
            <AlertCircle className="h-5 w-5 mr-2 text-orange-500" />
            <span className="text-lg font-bold text-orange-700">150 ₺ Borç</span>
          </div>
        </div>

        {/* Müşteri Kartı 2 */}
        <div className="bg-white rounded-3xl shadow-sm p-6 border border-gray-100 flex flex-col gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Mehmet Demir</h2>
            <div className="flex items-center text-gray-600 mt-2 bg-slate-50 p-3 rounded-xl">
              <MapPin className="h-6 w-6 mr-3 text-blue-500 flex-shrink-0" />
              <span className="text-base font-medium">Cumhuriyet Mah. Çiçek Sok. No:1, Üsküdar</span>
            </div>
          </div>
        </div>

      </div>

      {/* Ekle Butonu */}
      <button 
        onClick={() => setIsAddModalOpen(true)}
        className="fixed bottom-24 right-6 w-16 h-16 bg-blue-600 text-white rounded-full shadow-xl flex items-center justify-center hover:bg-blue-700 active:scale-95 transition-all z-40">
        <Plus className="h-8 w-8" />
      </button>

      {/* DÜZELTME BURADA: Modal'a isOpen={true} bilgisini gönderdik! */}
      {isAddModalOpen && (
        <AddCustomerDialog 
          isOpen={true} 
          onClose={() => setIsAddModalOpen(false)} 
        />
      )}
    </div>
  );
};

export default Customers;