import { useState } from "react";
import { Home, UtensilsCrossed, CalendarDays, Store, ShoppingBag, Plus } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import HomeScreen from "@/sections/HomeScreen";
import MenuScreen from "@/sections/MenuScreen";
import ReserveScreen from "@/sections/ReserveScreen";
import ShopScreen from "@/sections/ShopScreen";
import CartSheet from "@/components/CartSheet";

const navItems = [
  { id: "home", label: "Inicio", icon: Home, color: "#A855F7" },
  { id: "menu", label: "Menú", icon: UtensilsCrossed, color: "#A855F7" },
  { id: "reserve", label: "Reservar", icon: CalendarDays, color: "#06B6D4" },
  { id: "shop", label: "Tienda", icon: Store, color: "#06B6D4" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [fabOpen, setFabOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { totalItems } = useCart();

  const renderScreen = () => {
    switch (activeTab) {
      case "home": return <HomeScreen onNavigate={setActiveTab} />;
      case "menu": return <MenuScreen />;
      case "reserve": return <ReserveScreen />;
      case "shop": return <ShopScreen />;
      default: return <HomeScreen onNavigate={setActiveTab} />;
    }
  };

  const handleNav = (id: string) => {
    if (id === "cart") {
      setCartOpen(true);
    } else {
      setActiveTab(id);
    }
    setFabOpen(false);
  };

  return (
    <div className="h-screen w-full bg-[#0A0A12] flex flex-col max-w-md mx-auto relative overflow-hidden shadow-2xl">
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {renderScreen()}
      </div>

      {/* FAB Overlay */}
      {fabOpen && (
        <div className="absolute inset-0 z-40" onClick={() => setFabOpen(false)}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        </div>
      )}

      {/* Radial Nav Items */}
      {fabOpen && navItems.map((item, index) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        const angle = (index * 72 - 90) * (Math.PI / 180);
        const radius = 100;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        return (
          <button
            key={item.id}
            onClick={() => handleNav(item.id)}
            className="absolute z-50 flex flex-col items-center gap-1 transition-all duration-300"
            style={{
              bottom: `calc(2rem + 28px + ${y}px)`,
              left: `calc(50% + ${x}px - 28px)`,
            }}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl transition-all ${isActive ? "bg-gradient-to-br" : "glass"}`}
              style={isActive ? { background: `linear-gradient(135deg, ${item.color}, ${item.color}88)` } : {}}>
              <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-white/70"}`} />
            </div>
            <span className="text-[9px] text-white/60 font-medium whitespace-nowrap">{item.label}</span>
          </button>
        );
      })}

      {/* Cart radial button */}
      {fabOpen && (
        <button
          onClick={() => handleNav("cart")}
          className="absolute z-50 flex flex-col items-center gap-1 transition-all duration-300"
          style={{ bottom: `calc(2rem + 28px + 100px)`, left: `calc(50% - 28px)` }}
        >
          <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center shadow-xl relative">
            <ShoppingBag className="w-5 h-5 text-white/70" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#A855F7] text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{totalItems}</span>
            )}
          </div>
          <span className="text-[9px] text-white/60 font-medium">Carrito</span>
        </button>
      )}

      {/* Main FAB Button */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50">
        <button
          onClick={() => setFabOpen(!fabOpen)}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${fabOpen ? "rotate-45 bg-white/10" : "bg-gradient-to-br from-[#A855F7] to-[#06B6D4]"}`}
        >
          <Plus className={`w-6 h-6 text-white transition-transform duration-300`} />
        </button>
      </div>

      {/* Cart Sheet */}
      <CartSheet open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
