import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  XCircle,
  CheckCircle2,
  Package,
  Bike,
  Store,
  Clock,
  Star,
  Navigation,
} from "lucide-react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L, { type LatLngExpression } from "leaflet";
import { useApp } from "../context/AppContext";
import { RESTAURANTS } from "../data";
import { formatPrice } from "../utils/format";

const statusLabel: Record<string, string> = {
  created: "Commande créée",
  paid: "Paiement confirmé",
  assigned: "Livreur assigné",
  picked: "Récupérée au restaurant",
  on_the_way: "En route vers vous",
  completed: "Livrée 🎉",
  cancelled: "Annulée",
};

const statusIcon: Record<string, React.ReactNode> = {
  created: <Package size={16} />,
  paid: <CheckCircle2 size={16} />,
  assigned: <Bike size={16} />,
  picked: <Store size={16} />,
  on_the_way: <Navigation size={16} />,
  completed: <CheckCircle2 size={16} />,
  cancelled: <XCircle size={16} />,
};

const statusColor: Record<string, string> = {
  created: "bg-sky-500",
  paid: "bg-emerald-500",
  assigned: "bg-violet-500",
  picked: "bg-amber-500",
  on_the_way: "bg-orange-500",
  completed: "bg-rose-500",
  cancelled: "bg-red-500",
};

const makeIcon = (emoji: string, bg: string) =>
  L.divIcon({
    className: "woop-marker",
    html: `<div style="background:${bg};width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 4px 12px rgba(0,0,0,0.2);border:3px solid white;">${emoji}</div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });

const makeCourierIcon = () =>
  L.divIcon({
    className: "woop-marker woop-pulse",
    html: `<div style="background:#ff6b35;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:22px;box-shadow:0 4px 16px rgba(255,107,53,0.5);border:3px solid white;">🛵</div>`,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
  });

function FitBounds({ points }: { points: LatLngExpression[] }) {
  const map = useMap();
  useEffect(() => {
    if (points.length > 0) {
      const bounds = L.latLngBounds(points.map((p) => L.latLng(p as [number, number])));
      map.fitBounds(bounds, { padding: [60, 60], maxZoom: 15 });
    }
  }, [points, map]);
  return null;
}

export function TrackingPage() {
  const {
    selectedOrderId,
    orders,
    setPage,
    cancelOrder,
  } = useApp();

  const order = orders.find((o) => o.id === selectedOrderId) || orders[0];
  const restaurant = RESTAURANTS.find((r) => r.id === order?.restaurantId);

  // Animate courier position
  const [courierPos, setCourierPos] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    if (!order || !order.courier || !restaurant) return;
    const start = order.courier.coords;
    const mid = restaurant.coords;
    const end = order.customerCoords;

    const target = (() => {
      if (["completed", "cancelled"].includes(order.status)) return end;
      if (order.status === "on_the_way") return lerp(mid, end, 0.5);
      if (order.status === "picked") return lerp(mid, end, 0.1);
      if (order.status === "assigned") return lerp(start, mid, 0.5);
      return start;
    })();

    setCourierPos(target);
  }, [order?.status, order?.id]);

  // Continuous smooth motion while on_the_way
  useEffect(() => {
    if (!order || order.status !== "on_the_way" || !restaurant || !courierPos) return;
    const target = order.customerCoords;
    const id = window.setInterval(() => {
      setCourierPos((prev) => {
        if (!prev) return prev;
        const dx = target.lat - prev.lat;
        const dy = target.lng - prev.lng;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 0.0005) return prev;
        return {
          lat: prev.lat + dx * 0.05,
          lng: prev.lng + dy * 0.05,
        };
      });
    }, 1200);
    return () => clearInterval(id);
  }, [order?.status, order?.id]);

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-7xl mb-4">📭</div>
        <h1 className="text-3xl font-black mb-4">Aucune commande</h1>
        <button
          onClick={() => setPage("home")}
          className="h-12 px-6 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold shadow-lg shadow-orange-200"
        >
          Commander
        </button>
      </div>
    );
  }

  const isDone = order.status === "completed" || order.status === "cancelled";

  const steps: { key: string; label: string }[] = [
    { key: "created", label: "Commande reçue" },
    { key: "paid", label: "Paiement validé" },
    { key: "assigned", label: "Livreur assigné" },
    { key: "picked", label: "Récupérée" },
    { key: "on_the_way", label: "En route" },
    { key: "completed", label: "Livrée" },
  ];
  const stepIndex = steps.findIndex((s) => s.key === order.status);

  const mapPoints: LatLngExpression[] = [
    [restaurant!.coords.lat, restaurant!.coords.lng],
    [order.customerCoords.lat, order.customerCoords.lng],
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <button
        onClick={() => setPage("orders")}
        className="inline-flex items-center gap-2 text-slate-600 hover:text-orange-600 mb-4 text-sm font-semibold"
      >
        <ArrowLeft size={18} /> Retour
      </button>

      <div className="grid lg:grid-cols-[1fr_420px] gap-6">
        {/* Map */}
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm h-[500px] lg:h-[640px] relative">
          <MapContainer
            center={[order.customerCoords.lat, order.customerCoords.lng]}
            zoom={13}
            style={{ height: "100%", width: "100%" }}
            scrollWheelZoom
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <FitBounds points={mapPoints} />

            {/* Restaurant */}
            <Marker
              position={[restaurant!.coords.lat, restaurant!.coords.lng]}
              icon={makeIcon("🍽️", "#fbbf24")}
            >
              <Popup>
                <div className="font-bold">{restaurant!.name}</div>
                <div className="text-xs text-slate-500">{restaurant!.address}</div>
              </Popup>
            </Marker>

            {/* Customer */}
            <Marker
              position={[order.customerCoords.lat, order.customerCoords.lng]}
              icon={makeIcon("🏠", "#f43f5e")}
            >
              <Popup>
                <div className="font-bold">Vous</div>
                <div className="text-xs text-slate-500">{order.customerAddress}</div>
              </Popup>
            </Marker>

            {/* Courier */}
            {courierPos && !isDone && order.courier && (
              <Marker position={[courierPos.lat, courierPos.lng]} icon={makeCourierIcon()}>
                <Popup>
                  <div className="font-bold">{order.courier.name}</div>
                  <div className="text-xs text-slate-500">
                    {order.courier.vehicle} · ★ {order.courier.rating}
                  </div>
                </Popup>
              </Marker>
            )}

            {/* Route line */}
            <Polyline
              positions={[
                [restaurant!.coords.lat, restaurant!.coords.lng],
                [order.customerCoords.lat, order.customerCoords.lng],
              ]}
              pathOptions={{
                color: "#ff6b35",
                weight: 4,
                dashArray: "8 10",
                opacity: 0.7,
              }}
            />
          </MapContainer>

          {/* Status banner */}
          <div className="absolute top-4 left-4 right-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 z-[1000]">
            <div
              className={`w-10 h-10 rounded-full ${
                statusColor[order.status]
              } text-white flex items-center justify-center shrink-0 ${
                !isDone ? "woop-pulse" : ""
              }`}
            >
              {statusIcon[order.status]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-black text-sm sm:text-base">
                {statusLabel[order.status]}
              </div>
              <div className="text-xs text-slate-500 line-clamp-1">
                {order.id} · {order.restaurantName}
              </div>
            </div>
            {!isDone && order.status === "on_the_way" && (
              <div className="text-right shrink-0">
                <div className="text-xs text-slate-500 flex items-center gap-1">
                  <Clock size={10} /> ETA
                </div>
                <div className="font-black text-orange-600">
                  {order.estimatedMinutes - Math.floor((Date.now() - order.createdAt) / 60000) > 0
                    ? `${Math.max(1, order.estimatedMinutes - Math.floor((Date.now() - order.createdAt) / 60000))} min`
                    : "Imminent"}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          {/* Courier card */}
          {order.courier && !isDone && (
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4">
                <img
                  src={order.courier.avatar}
                  alt={order.courier.name}
                  className="w-14 h-14 rounded-2xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-black">{order.courier.name}</div>
                  <div className="text-xs text-slate-500 flex items-center gap-2">
                    <span>{order.courier.vehicle}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Star size={10} fill="currentColor" className="text-amber-500" />
                      {order.courier.rating}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <a
                  href={`tel:${order.courier.phone}`}
                  className="h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center gap-2 text-sm font-bold hover:bg-slate-800"
                >
                  <Phone size={16} /> Appeler
                </a>
                <button className="h-11 rounded-xl bg-emerald-500 text-white flex items-center justify-center gap-2 text-sm font-bold hover:bg-emerald-600">
                  <MessageCircle size={16} /> Chat
                </button>
              </div>
            </div>
          )}

          {/* Progress steps */}
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
            <h3 className="font-black mb-4">Progression</h3>
            <div className="space-y-0">
              {steps.map((s, i) => {
                const done = i <= stepIndex && order.status !== "cancelled";
                const current = i === stepIndex && order.status !== "cancelled";
                const event = order.events.find((e) => {
                  const mapping: Record<string, string> = {
                    created: "order_created",
                    paid: "payment_success",
                    assigned: "delivery_assigned",
                    picked: "delivery_picked",
                    on_the_way: "delivery_picked",
                    completed: "delivery_completed",
                  };
                  return e.type === mapping[s.key];
                });
                return (
                  <div key={s.key} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                          done
                            ? `${statusColor[s.key]} text-white`
                            : "bg-slate-100 text-slate-400"
                        } ${current ? "woop-pulse" : ""}`}
                      >
                        {done ? <CheckCircle2 size={16} /> : i + 1}
                      </div>
                      {i < steps.length - 1 && (
                        <div
                          className={`w-0.5 flex-1 my-1 ${
                            i < stepIndex ? "bg-emerald-400" : "bg-slate-200"
                          }`}
                          style={{ minHeight: 24 }}
                        />
                      )}
                    </div>
                    <div className="pb-4 flex-1">
                      <div
                        className={`font-semibold text-sm ${
                          done ? "text-slate-900" : "text-slate-400"
                        }`}
                      >
                        {s.label}
                      </div>
                      {event && (
                        <div className="text-xs text-slate-500 mt-0.5">
                          {new Date(event.timestamp).toLocaleTimeString()}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {order.status === "cancelled" && (
              <div className="mt-4 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm">
                Cette commande a été annulée. Un remboursement sera effectué.
              </div>
            )}
          </div>

          {/* Order summary */}
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-black">Détails</h3>
              <span className="text-xs text-slate-400 font-mono">{order.id}</span>
            </div>
            <div className="space-y-2 text-sm">
              {order.items.map((i) => (
                <div key={i.dish.id} className="flex justify-between">
                  <span className="text-slate-600">
                    {i.quantity}× {i.dish.name}
                  </span>
                  <span className="font-semibold">
                    {formatPrice(i.dish.price * i.quantity)}
                  </span>
                </div>
              ))}
              <div className="border-t border-slate-100 pt-2 mt-2 flex justify-between">
                <span className="font-bold">Total</span>
                <span className="font-black text-orange-600">
                  {formatPrice(order.total)}
                </span>
              </div>
            </div>

            {!isDone && (
              <button
                onClick={() => {
                  if (confirm("Annuler cette commande ?")) cancelOrder(order.id);
                }}
                className="mt-4 w-full h-10 rounded-xl border border-red-200 text-red-600 font-bold text-sm hover:bg-red-50 flex items-center justify-center gap-2"
              >
                <XCircle size={16} /> Annuler la commande
              </button>
            )}
          </div>

          {/* Event stream preview */}
          <div className="bg-slate-900 rounded-3xl p-5 text-white">
            <h3 className="font-black mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 woop-pulse" />
              Flux d'événements
            </h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {order.events.length === 0 ? (
                <p className="text-xs text-slate-400">En attente...</p>
              ) : (
                order.events.map((e) => (
                  <div
                    key={e.id}
                    className="text-xs font-mono bg-white/5 border border-white/10 rounded-lg p-2"
                  >
                    <div className="text-emerald-300 font-bold">{e.type}</div>
                    <div className="text-slate-300">{e.message}</div>
                    <div className="text-slate-500 mt-0.5">
                      {new Date(e.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function lerp(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
  t: number
) {
  return {
    lat: a.lat + (b.lat - a.lat) * t,
    lng: a.lng + (b.lng - a.lng) * t,
  };
}
