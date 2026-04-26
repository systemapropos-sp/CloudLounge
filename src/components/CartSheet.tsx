import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/hooks/useCart";

interface CartSheetProps {
  open: boolean;
  onClose: () => void;
}

export default function CartSheet({ open, onClose }: CartSheetProps) {
  const { items, updateQuantity, removeItem, totalItems, totalPrice } = useCart();

  if (!open) return null;

  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end">
      <div className="flex-1 bg-black/60" onClick={onClose} />
      <div className="bg-[#0A0A12] rounded-t-3xl max-h-[75%] flex flex-col border-t border-white/10">
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <div>
            <h3 className="text-white text-xl font-bold" style={{ fontFamily: 'Outfit, sans-serif' }}>Tu Carrito</h3>
            <p className="text-white/40 text-xs">{totalItems} artículos</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 glass rounded-full flex items-center justify-center">
            <X className="w-4 h-4 text-white/60" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-2 no-scrollbar">
          {items.length === 0 ? (
            <div className="flex flex-col items-center py-10">
              <ShoppingBag className="w-12 h-12 text-white/10 mb-3" />
              <p className="text-sm text-white/40">Tu carrito está vacío</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="glass rounded-2xl p-3 flex gap-3">
                  <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between">
                      <h4 className="text-white text-sm font-semibold truncate">{item.name}</h4>
                      <button onClick={() => removeItem(item.id)} className="text-white/20 hover:text-red-400 ml-2"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <div className="flex items-center gap-2 glass rounded-full px-2 py-1">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-5 h-5 flex items-center justify-center rounded-full bg-white/10 text-white"><Minus className="w-3 h-3" /></button>
                        <span className="text-xs font-bold text-white w-3 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-5 h-5 flex items-center justify-center rounded-full bg-white/10 text-white"><Plus className="w-3 h-3" /></button>
                      </div>
                      <span className="text-[#A855F7] font-bold text-sm">${item.price * item.quantity}</span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="glass rounded-2xl p-4 mt-2">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-white/50"><span>Subtotal</span><span className="text-white/80">${totalPrice}</span></div>
                  <div className="flex justify-between text-white/50"><span>Envío</span><span className="text-[#06B6D4] font-semibold">Gratis</span></div>
                  <div className="border-t border-white/10 pt-2 flex justify-between text-white font-bold text-base"><span>Total</span><span>${totalPrice}</span></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 pb-6 pt-2">
            <button className="w-full h-12 bg-gradient-to-r from-[#A855F7] to-[#06B6D4] text-white font-bold rounded-xl text-sm shadow-lg shadow-[#A855F7]/20 flex items-center justify-center">
              Proceder al Pago <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
