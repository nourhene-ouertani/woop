import {
  CheckCircle2,
  Clock,
  ChevronRight,
  XCircle,
  Bike,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { formatPrice } from "../utils/format";

const statusLabel: Record<string, string> = {
  created: "En préparation",
  paid: "Paiement validé",
  assigned: "Livreur assigné",
  picked: "Récupérée",
  on_the_way: "En route",
  completed: "Livrée",
  cancelled: "Annulée",
};

const statusColor: Record<string, string> = {
  created: "bg-sky-100 text-sky-700",
  paid: "bg-emerald-100 text-emerald-700",
  assigned: "bg-violet-100 text-violet-700",
  picked: "bg-amber-100 text-amber-700",
  on_the_way: "bg-orange-100 text-orange-700",
  completed: "bg-slate-100 text-slate-700",
  cancelled: "bg-red-100 text-red-700",
};

export function OrdersPage() {
  const { orders, setPage, setSelectedOrderId } = useApp();

  if (orders.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-7xl mb-4">📦</div>
        <h1 className="text-3xl font-black mb-2">Aucune commande</h1>
        <p className="text-slate-500 mb-6">
          Vos commandes passées et en cours apparaîtront ici.
        </p>
        <button
          onClick={() => setPage("home")}
          className="h-12 px-6 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold shadow-lg shadow-orange-200"
        >
          Découvrir les restaurants
        </button>
      </div>
    );
  }

  const active = orders.filter(
    (o) => o.status !== "completed" && o.status !== "cancelled"
  );
  const past = orders.filter(
    (o) => o.status === "completed" || o.status === "cancelled"
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mb-8">
        Mes commandes
      </h1>

      {active.length > 0 && (
        <section className="mb-10">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Clock size={14} /> En cours ({active.length})
          </h2>
          <div className="space-y-3">
            {active.map((o) => (
              <OrderCard
                key={o.id}
                order={o}
                onClick={() => {
                  setSelectedOrderId(o.id);
                  setPage("tracking");
                }}
                highlight
              />
            ))}
          </div>
        </section>
      )}

      {past.length > 0 && (
        <section>
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
            <CheckCircle2 size={14} /> Historique ({past.length})
          </h2>
          <div className="space-y-3">
            {past.map((o) => (
              <OrderCard
                key={o.id}
                order={o}
                onClick={() => {
                  setSelectedOrderId(o.id);
                  setPage("tracking");
                }}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function OrderCard({
  order,
  onClick,
  highlight,
}: {
  order: any;
  onClick: () => void;
  highlight?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left bg-white rounded-3xl p-5 border transition-all ${
        highlight
          ? "border-orange-200 shadow-md hover:shadow-xl"
          : "border-slate-100 hover:border-slate-300"
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
            order.status === "cancelled" ? "bg-red-100" : "bg-orange-100"
          }`}
        >
          {order.status === "completed" ? (
            <CheckCircle2 className="text-emerald-600" />
          ) : order.status === "cancelled" ? (
            <XCircle className="text-red-500" />
          ) : (
            <Bike className="text-orange-600" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-black text-slate-900 line-clamp-1">
                {order.restaurantName}
              </h3>
              <div className="text-xs text-slate-500 font-mono mt-0.5">
                {order.id} · {new Date(order.createdAt).toLocaleString("fr-FR")}
              </div>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                statusColor[order.status]
              }`}
            >
              {statusLabel[order.status]}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <div className="text-sm text-slate-600 truncate pr-4">
              {order.items.map((i: any) => `${i.quantity}× ${i.dish.name}`).join(", ")}
            </div>
            <div className="text-right shrink-0 flex items-center gap-3">
              <div className="font-black text-orange-600">
                {formatPrice(order.total)}
              </div>
              <ChevronRight size={18} className="text-slate-400" />
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}
