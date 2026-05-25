import { useApp } from "../context/AppContext";
import { Radio, X } from "lucide-react";
import { useState } from "react";

const colorFor = (type: string) => {
  switch (type) {
    case "order_created":
      return "bg-sky-100 text-sky-700 border-sky-200";
    case "payment_success":
      return "bg-emerald-100 text-emerald-700 border-emerald-200";
    case "delivery_assigned":
      return "bg-violet-100 text-violet-700 border-violet-200";
    case "delivery_picked":
      return "bg-amber-100 text-amber-700 border-amber-200";
    case "delivery_completed":
      return "bg-rose-100 text-rose-700 border-rose-200";
    case "order_cancelled":
      return "bg-red-100 text-red-700 border-red-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
};

const serviceColor = (s: string) => {
  switch (s) {
    case "order": return "bg-sky-500";
    case "payment": return "bg-emerald-500";
    case "delivery": return "bg-violet-500";
    case "restaurant": return "bg-amber-500";
    default: return "bg-slate-500";
  }
};

export function EventsPanel() {
  const { events } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating trigger */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-2xl bg-slate-900 text-white shadow-2xl hover:scale-105 transition"
        title="Événements Kafka"
      >
        <span className="relative flex w-2.5 h-2.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
          <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-emerald-400" />
        </span>
        <Radio size={18} />
        <span className="text-sm font-semibold">Events</span>
        <span className="ml-1 text-xs bg-white/20 px-2 py-0.5 rounded-full">
          {events.length}
        </span>
      </button>

      {/* Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative w-full max-w-md bg-slate-900 text-slate-100 flex flex-col woop-slide-in shadow-2xl">
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Radio size={18} className="text-emerald-400 woop-blink" />
                  <h3 className="font-bold text-lg">Kafka Events Stream</h3>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Communication asynchrone entre microservices
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center"
              >
                <X size={18} />
              </button>
            </div>

            {/* Microservices legend */}
            <div className="px-6 py-3 border-b border-white/10 flex items-center gap-4 text-[11px]">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500" /> Restaurant</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-sky-500" /> Order</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Payment</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-violet-500" /> Delivery</span>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              {events.length === 0 ? (
                <div className="text-center text-slate-500 py-12 text-sm">
                  Aucun événement pour l'instant.
                  <br />
                  Passe une commande pour voir le flux en direct ✨
                </div>
              ) : (
                events.map((e, i) => (
                  <div
                    key={e.id}
                    className={`rounded-xl border p-3 ${colorFor(e.type)} ${
                      i === 0 ? "woop-slide-in" : ""
                    }`}
                    style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-1 self-stretch rounded-full ${serviceColor(e.service)}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <code className="text-xs font-mono font-bold text-emerald-300">
                            {e.type}
                          </code>
                          <span className="text-[10px] text-slate-400 font-mono">
                            [{e.service}-service]
                          </span>
                        </div>
                        <p className="text-sm mt-1 text-slate-200">{e.message}</p>
                        <div className="flex items-center gap-3 mt-2 text-[10px] text-slate-500 font-mono">
                          <span>order: {e.orderId}</span>
                          <span>·</span>
                          <span>{new Date(e.timestamp).toLocaleTimeString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
