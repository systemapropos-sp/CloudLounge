import { useState } from "react";
import { shopProducts } from "@/types/menu";
import { useCart } from "@/hooks/useCart";
import { Search, ShoppingBag, Minus, Plus } from "lucide-react";

const shopCategories = [
  { id: "all", name: "Todo" },
  { id: "vapes", name: "Vapes" },
  { id: "liquidos", name: "Líquidos" },
  { id: "accesorios", name: "Accesorios" },
];

export default function ShopScreen() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const { addItem, items, updateQuantity } = useCart();

  const filtered = shopProducts
    .filter((p) => activeCategory === "all" || p.category === activeCategory)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  const getQty = (id: string) => items.find((i) => i.id === id)?.quantity || 0;

  return (
    <div className="h-full flex flex-col bg-[#0A0A12]">
      <div className="px-5 pt-20 pb-3">
        <h2 className="text-white text-2xl font-bold" style={{ fontFamily: 'Outfit, sans-serif' }}>Tienda Express</h2>
        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input type="text" placeholder="Buscar..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full h-10 glass rounded-xl pl-10 pr-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#A855F7]/50" />
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-1">
          {shopCategories.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${activeCategory === cat.id ? "bg-gradient-to-r from-[#A855F7] to-[#7C3AED] text-white" : "glass text-white/50"}`}>
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-28 no-scrollbar">
        <div className="grid grid-cols-2 gap-3 pt-1">
          {filtered.map((product) => {
            const qty = getQty(product.id);
            return (
              <div key={product.id} className="glass rounded-2xl overflow-hidden flex flex-col">
                <div className="relative aspect-square">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  {qty === 0 ? (
                    <button onClick={() => addItem(product)} className="absolute bottom-2 right-2 w-8 h-8 bg-[#A855F7] hover:bg-[#9333EA] rounded-full flex items-center justify-center shadow-lg shadow-[#A855F7]/30 transition-colors">
                      <ShoppingBag className="w-4 h-4 text-white" />
                    </button>
                  ) : (
                    <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-[#0A0A12]/80 rounded-full px-1.5 py-1">
                      <button onClick={() => updateQuantity(product.id, qty - 1)} className="w-5 h-5 flex items-center justify-center rounded-full bg-white/10 text-white"><Minus className="w-3 h-3" /></button>
                      <span className="text-xs font-bold text-white w-3 text-center">{qty}</span>
                      <button onClick={() => updateQuantity(product.id, qty + 1)} className="w-5 h-5 flex items-center justify-center rounded-full bg-white/10 text-white"><Plus className="w-3 h-3" /></button>
                    </div>
                  )}
                </div>
                <div className="p-3 flex flex-col flex-1">
                  <h3 className="text-white text-sm font-semibold">{product.name}</h3>
                  <p className="text-white/30 text-[10px] line-clamp-2 flex-1">{product.description}</p>
                  <span className="text-[#A855F7] font-bold text-sm mt-1">${product.price}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
