import { galleryImages, events, shopProducts } from "@/types/menu";
import { useCart } from "@/hooks/useCart";
import { MapPin, Clock, Phone, Star, ChevronRight, ShoppingBag } from "lucide-react";

export default function HomeScreen({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const { addItem } = useCart();
  const popular = shopProducts.filter((p) => p.popular);

  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-[#0A0A12]">
      {/* Hero */}
      <div className="relative h-60">
        <img src="/hero-bg.jpg" alt="CloudLounge" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A12] via-[#0A0A12]/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h2 className="text-white text-3xl font-bold tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Cloud<span className="text-[#A855F7]">Lounge</span>
          </h2>
          <p className="text-white/50 text-xs mt-1">Vape & Hookah Lounge</p>
        </div>
      </div>

      <div className="px-5 pt-4 pb-28 space-y-6">
        {/* Info glass cards */}
        <div className="flex gap-2">
          <div className="flex-1 glass rounded-2xl p-3 flex flex-col items-center text-center gap-1">
            <Clock className="w-4 h-4 text-[#A855F7]" />
            <span className="text-white/60 text-[10px]">Horario</span>
            <span className="text-white text-[11px] font-semibold">5PM - 2AM</span>
          </div>
          <div className="flex-1 glass rounded-2xl p-3 flex flex-col items-center text-center gap-1">
            <MapPin className="w-4 h-4 text-[#06B6D4]" />
            <span className="text-white/60 text-[10px]">Ubicación</span>
            <span className="text-white text-[11px] font-semibold">Centro</span>
          </div>
          <div className="flex-1 glass rounded-2xl p-3 flex flex-col items-center text-center gap-1">
            <Star className="w-4 h-4 text-[#A855F7]" />
            <span className="text-white/60 text-[10px]">Rating</span>
            <span className="text-white text-[11px] font-semibold">4.9 ★</span>
          </div>
        </div>

        {/* Gallery horizontal */}
        <div>
          <h3 className="text-white text-base font-semibold mb-3" style={{ fontFamily: 'Outfit, sans-serif' }}>Galería</h3>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {galleryImages.map((img) => (
              <div key={img.id} className="shrink-0 w-72 h-40 rounded-2xl overflow-hidden relative group">
                <img src={img.src} alt={img.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-3 left-3 text-white text-sm font-medium">{img.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Events */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white text-base font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>Eventos</h3>
            <button onClick={() => onNavigate("reserve")} className="text-[#A855F7] text-xs font-medium flex items-center gap-0.5">
              Reservar <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-2.5">
            {events.map((event) => (
              <div key={event.id} className="glass rounded-2xl p-3 flex gap-3 items-center">
                <img src={event.image} alt={event.title} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-white text-sm font-semibold truncate">{event.title}</h4>
                  <p className="text-[#A855F7] text-[10px] font-medium mt-0.5">{event.date}</p>
                  <p className="text-white/40 text-[10px] truncate">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular shop items */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white text-base font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>Tienda Express</h3>
            <button onClick={() => onNavigate("shop")} className="text-[#06B6D4] text-xs font-medium">Ver todo</button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {popular.map((product) => (
              <div key={product.id} className="glass rounded-2xl overflow-hidden">
                <div className="relative aspect-square">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  <button onClick={() => addItem(product)} className="absolute bottom-2 right-2 w-8 h-8 bg-[#A855F7] hover:bg-[#9333EA] rounded-full flex items-center justify-center shadow-lg shadow-[#A855F7]/30 transition-colors">
                    <ShoppingBag className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="p-3">
                  <h4 className="text-white text-sm font-semibold truncate">{product.name}</h4>
                  <span className="text-[#A855F7] font-bold text-sm">${product.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact glass */}
        <div className="glass rounded-2xl p-4 space-y-2.5">
          <h4 className="text-white text-sm font-semibold mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>Contacto</h4>
          <div className="flex items-center gap-2 text-xs text-white/50">
            <Phone className="w-3.5 h-3.5 text-[#A855F7]" />
            <span>+1 809 555 7890</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/50">
            <MapPin className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>Av. Principal 456, Centro</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/50">
            <Clock className="w-3.5 h-3.5 text-[#A855F7]" />
            <span>Lun - Dom: 5PM - 2AM</span>
          </div>
        </div>
      </div>
    </div>
  );
}
