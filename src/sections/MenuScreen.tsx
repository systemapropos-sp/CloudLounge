import { useState } from "react";
import { menuItems } from "@/types/menu";
import { ChevronDown, Plus } from "lucide-react";

const menuCategories = [
  { id: "hookah", name: "Hookah", icon: "🌬️" },
  { id: "bebidas", name: "Bebidas", icon: "🍸" },
  { id: "snacks", name: "Snacks", icon: "🍟" },
];

export default function MenuScreen() {
  const [openCategory, setOpenCategory] = useState<string | null>("hookah");

  return (
    <div className="h-full flex flex-col bg-[#0A0A12]">
      <div className="px-5 pt-20 pb-3">
        <h2 className="text-white text-2xl font-bold" style={{ fontFamily: 'Outfit, sans-serif' }}>Menú del Lounge</h2>
        <p className="text-white/40 text-xs mt-0.5">Explora nuestras opciones</p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-28 no-scrollbar space-y-2">
        {menuCategories.map((cat) => {
          const items = menuItems.filter((item) => item.category === cat.id);
          const isOpen = openCategory === cat.id;
          return (
            <div key={cat.id} className="glass rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenCategory(isOpen ? null : cat.id)}
                className="w-full flex items-center justify-between p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{cat.icon}</span>
                  <span className="text-white font-semibold text-sm">{cat.name}</span>
                  <span className="text-white/30 text-xs">({items.length})</span>
                </div>
                <ChevronDown className={`w-5 h-5 text-white/40 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 space-y-2">
                  {items.map((item) => (
                    <div key={item.id} className="bg-white/[0.03] rounded-xl p-3 flex gap-3 border border-white/5">
                      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover shrink-0" />
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div>
                          <h4 className="text-white text-sm font-semibold">{item.name}</h4>
                          <p className="text-white/35 text-[11px] line-clamp-2">{item.description}</p>
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-[#A855F7] font-bold text-sm">${item.price}</span>
                          <button className="w-6 h-6 bg-[#A855F7]/20 hover:bg-[#A855F7]/40 rounded-full flex items-center justify-center transition-colors">
                            <Plus className="w-3 h-3 text-[#A855F7]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
