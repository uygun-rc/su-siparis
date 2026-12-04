import { useState } from "react";
import { Banknote, CreditCard, FileText, Calendar, TrendingUp } from "lucide-react";

// Mock data
const accountingData = {
  daily: {
    totalEarnings: 3450,
    totalCash: 1850,
    totalCard: 1600,
    debts: [
      { id: "1", customerName: "Mehmet Kaya", amount: 120, brand: "SakaSu" },
      { id: "2", customerName: "Zeynep Arslan", amount: 80, brand: "ÇamSu" },
      { id: "3", customerName: "Can Özdemir", amount: 150, brand: "SakaSu" },
      { id: "4", customerName: "Elif Şahin", amount: 95, brand: "ÇamSu" },
    ],
  },
  weekly: {
    totalEarnings: 24150,
    totalCash: 13200,
    totalCard: 10950,
    debts: [
      { id: "1", customerName: "Mehmet Kaya", amount: 240, brand: "SakaSu" },
      { id: "2", customerName: "Zeynep Arslan", amount: 160, brand: "ÇamSu" },
      { id: "3", customerName: "Can Özdemir", amount: 300, brand: "SakaSu" },
    ],
  },
  monthly: {
    totalEarnings: 103600,
    totalCash: 58400,
    totalCard: 45200,
    debts: [
      { id: "1", customerName: "Mehmet Kaya", amount: 960, brand: "SakaSu" },
      { id: "2", customerName: "Zeynep Arslan", amount: 640, brand: "ÇamSu" },
    ],
  },
};

type Period = "daily" | "weekly" | "monthly";

export function Accounting() {
  const [selectedPeriod, setSelectedPeriod] = useState<Period>("daily");

  const data = accountingData[selectedPeriod];

  const periodLabels: Record<Period, string> = {
    daily: "Günlük",
    weekly: "Haftalık",
    monthly: "Aylık",
  };

  return (
    // Dashboard ve Customers ile birebir aynı ana arka plan
    <div className="min-h-full bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50">
      
      {/* Dashboard ile Birebir Aynı Header */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white px-6 py-8 shadow-2xl">
        <h1 className="text-3xl font-bold mb-2">Kasa</h1>
        <p className="text-base opacity-95 font-medium">Hesap Özeti</p>
      </div>

      {/* Ortak iç boşluklar (px-5 py-6 pb-32) */}
      <div className="px-5 py-6 pb-32 flex flex-col gap-5">
        
        {/* Period Selector */}
        <div className="flex gap-2">
          {(["daily", "weekly", "monthly"] as Period[]).map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`flex-1 py-3 rounded-2xl text-sm font-bold transition-all duration-300 ${
                selectedPeriod === period
                  ? "bg-gradient-to-r from-cyan-600 to-indigo-500 text-white shadow-lg scale-105"
                  : "bg-white/80 backdrop-blur-sm text-gray-700 border border-gray-200/50 hover:shadow-md active:scale-95"
              }`}
            >
              <Calendar className="w-4 h-4 inline-block mr-1" />
              {periodLabels[period]}
            </button>
          ))}
        </div>

        {/* Total Earnings - Hero Section */}
        <div className="bg-gradient-to-br from-cyan-600 via-blue-500 to-indigo-500 text-white rounded-3xl shadow-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6" strokeWidth={2.5} />
              </div>
              <p className="text-base font-bold opacity-90">
                {periodLabels[selectedPeriod]} Toplam
              </p>
            </div>
            <p className="text-5xl font-bold tracking-tight">
              ₺{data.totalEarnings.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Cash and Card Breakdown */}
        <div className="grid grid-cols-2 gap-3">
          {/* Total Cash */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-4 border border-emerald-200/50 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-lg flex items-center justify-center shadow-md">
                <Banknote className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <p className="text-sm font-bold text-gray-700">Nakit</p>
            </div>
            <p className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">
              ₺{data.totalCash.toLocaleString()}
            </p>
          </div>

          {/* Total Card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-4 border border-blue-200/50 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-500 rounded-lg flex items-center justify-center shadow-md">
                <CreditCard className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <p className="text-sm font-bold text-gray-700">Kart</p>
            </div>
            <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
              ₺{data.totalCard.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Debts */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-orange-200/50 overflow-hidden mt-2">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-5 py-4 flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <h2 className="text-base font-bold">
              {periodLabels[selectedPeriod]} Veresiyeler
            </h2>
          </div>
          <div className="divide-y divide-gray-100">
            {data.debts.map((debt) => (
              <div
                key={debt.id}
                className="flex justify-between items-center px-5 py-4 hover:bg-gradient-to-r hover:from-orange-50 hover:to-amber-50 transition-all duration-300"
              >
                <div>
                  <p className="text-base font-bold text-gray-900">
                    {debt.customerName}
                  </p>
                  <p className="text-xs text-gray-600 font-medium">{debt.brand}</p>
                </div>
                <p className="text-xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                  ₺{debt.amount}
                </p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 px-5 py-4 border-t-2 border-orange-200">
            <div className="flex justify-between items-center">
              <p className="text-sm font-bold text-gray-900">Toplam Veresiye</p>
              <p className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                ₺{data.debts.reduce((sum, debt) => sum + debt.amount, 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}