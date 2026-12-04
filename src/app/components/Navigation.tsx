import { Link, useLocation } from "react-router";
import { Package, Wallet, Users, Settings, CheckCircle2 } from "lucide-react";

export function Navigation() {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: Package, label: "Siparişler" },
    { path: "/delivered", icon: CheckCircle2, label: "Teslim" },
    { path: "/accounting", icon: Wallet, label: "Kasa" },
    { path: "/customers", icon: Users, label: "Müşteriler" },
    { path: "/settings", icon: Settings, label: "Ayarlar" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-4px_24px_rgba(0,0,0,0.12)] z-50 border-t-2 border-gray-100">
      <div className="flex justify-around items-center px-2 py-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center min-w-[68px] min-h-[64px] rounded-[20px] transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-xl scale-105"
                  : "text-gray-600 hover:bg-gray-100 active:scale-95"
              }`}
            >
              <Icon className="w-7 h-7 mb-1" strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-xs font-bold ${isActive ? "font-extrabold" : ""}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
