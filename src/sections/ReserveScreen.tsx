import { useState } from "react";
import { Calendar, Clock, Users, Check } from "lucide-react";

const timeSlots = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00", "00:00"];
const tableTypes = [
  { id: "standard", name: "Estándar", desc: "Mesa para 2-4 personas", price: 0 },
  { id: "hookah", name: "Hookah Zone", desc: "Mesa con hookah incluido", price: 250 },
  { id: "vip", name: "VIP Booth", desc: "Área privada para 6-8 personas", price: 500 },
];

export default function ReserveScreen() {
  const [selectedDate, setSelectedDate] = useState("Hoy");
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    if (selectedTime && selectedTable) setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="h-full flex flex-col items-center justify-center px-6 bg-[#0A0A12]">
        <div className="w-20 h-20 bg-[#A855F7]/20 rounded-full flex items-center justify-center mb-5">
          <Check className="w-10 h-10 text-[#A855F7]" />
        </div>
        <h2 className="text-white text-xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>¡Reserva Confirmada!</h2>
        <p className="text-white/50 text-sm text-center">
          {selectedDate} a las {selectedTime}<br />
          {tableTypes.find((t) => t.id === selectedTable)?.name}
        </p>
        <button onClick={() => setConfirmed(false)} className="mt-6 px-6 py-2.5 glass rounded-full text-white text-sm font-medium hover:bg-white/10 transition-colors">
          Nueva Reserva
        </button>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#0A0A12]">
      <div className="px-5 pt-20 pb-3">
        <h2 className="text-white text-2xl font-bold" style={{ fontFamily: 'Outfit, sans-serif' }}>Reservar Mesa</h2>
        <p className="text-white/40 text-xs mt-0.5">Selecciona fecha, hora y tipo de mesa</p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-28 no-scrollbar space-y-5">
        {/* Date */}
        <div>
          <h3 className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5" /> Fecha
          </h3>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {["Hoy", "Mañana", "Sáb 26", "Dom 27", "Lun 28"].map((d) => (
              <button key={d} onClick={() => setSelectedDate(d)} className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${selectedDate === d ? "bg-[#A855F7] text-white" : "glass text-white/60"}`}>
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Time */}
        <div>
          <h3 className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
            <Clock className="w-3.5 h-3.5" /> Hora
          </h3>
          <div className="grid grid-cols-4 gap-2">
            {timeSlots.map((t) => (
              <button key={t} onClick={() => setSelectedTime(t)} className={`py-2.5 rounded-xl text-xs font-semibold transition-all ${selectedTime === t ? "bg-[#06B6D4] text-[#0A0A12]" : "glass text-white/60 hover:bg-white/10"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Table Type */}
        <div>
          <h3 className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
            <Users className="w-3.5 h-3.5" /> Tipo de Mesa
          </h3>
          <div className="space-y-2">
            {tableTypes.map((table) => (
              <button key={table.id} onClick={() => setSelectedTable(table.id)} className={`w-full glass rounded-2xl p-4 flex items-center gap-3 transition-all ${selectedTable === table.id ? "border-[#A855F7]/50 bg-[#A855F7]/10" : ""}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selectedTable === table.id ? "bg-[#A855F7]" : "bg-white/5"}`}>
                  <Users className={`w-5 h-5 ${selectedTable === table.id ? "text-white" : "text-white/40"}`} />
                </div>
                <div className="text-left flex-1">
                  <h4 className="text-white text-sm font-semibold">{table.name}</h4>
                  <p className="text-white/40 text-[11px]">{table.desc}</p>
                </div>
                <span className="text-[#A855F7] font-bold text-sm">{table.price > 0 ? `$${table.price}` : "Gratis"}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Confirm */}
        <button
          onClick={handleConfirm}
          disabled={!selectedTime || !selectedTable}
          className={`w-full h-12 rounded-xl text-sm font-bold transition-all ${selectedTime && selectedTable ? "bg-gradient-to-r from-[#A855F7] to-[#06B6D4] text-white shadow-lg shadow-[#A855F7]/20" : "bg-white/5 text-white/30 cursor-not-allowed"}`}
        >
          Confirmar Reserva
        </button>
      </div>
    </div>
  );
}
