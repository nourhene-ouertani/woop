import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Star,
  Clock,
  MapPin,
  Plus,
  Minus,
  Check,
  Flame,
  Leaf,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { RESTAURANTS } from "../data";
import type { Dish } from "../types";
import { formatPrice } from "../utils/format";

const categoryLabel = (c: Dish["category"]) => {
  switch (c) {
    case "entree": return "Entrées";
    case "plat": return "Plats";
    case "dessert": return "Desserts";
    case "boisson": return "Boissons";
  }
};

export function RestaurantPage() {
  const {
    selectedRestaurantId,
    setPage,
    cart,
    addToCart,
    updateQty,
    cartRestaurantId,
  } = useApp();

  const [activeTab, setActiveTab] = useState<Dish["category"] | "all">("all");

  const restaurant = useMemo(
    () => RESTAURANTS.find((r) => r.id === selectedRestaurantId),
    [selectedRestaurantId]
  );

  if (!restaurant) {
    return (
      <div className="max-w-4xl mx-auto p-12 text-center">
        <p>Restaurant introuvable.</p>
        <button onClick={() => setPage("home")} className="mt-4 underline">
          Retour
        </button>
      </div>
    );
  }

  const qtyFor = (dishId: string) =>
    cart.find((i) => i.dish.id === dishId)?.quantity ?? 0;

  const categories: Dish["category"][] = ["entree", "plat", "dessert", "boisson"];

  const tabs: { id: Dish["category"] | "all"; label: string }[] = [
    { id: "all", label: "Tout" },
    ...categories.map((c) => ({ id: c, label: categoryLabel(c) })),
  ];

  const visibleDishes =
    activeTab === "all"
      ? restaurant.dishes
      : restaurant.dishes.filter((d) => d.category === activeTab);

  const grouped = categories
    .map((c) => ({
      cat: c,
      items: visibleDishes.filter((d) => d.category === c),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <div>
      {/* Cover */}
      <div className="relative h-64 sm:h-80 overflow-hidden">
        <img
          src={restaurant.cover}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <button
          onClick={() => setPage("home")}
          className="absolute top-4 left-4 sm:left-8 w-11 h-11 rounded-full bg-white/95 backdrop-blur flex items-center justify-center shadow-lg hover:scale-105 transition"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="absolute bottom-0 left-0 right-0 text-white px-4 sm:px-8 pb-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {restaurant.tags.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur text-[11px] font-semibold"
                >
                  {t}
                </span>
              ))}
            </div>
            <h1 className="text-3xl sm:text-5xl font-black">{restaurant.name}</h1>
            <p className="mt-1 text-white/90 text-sm sm:text-base">
              {restaurant.cuisine} · {restaurant.address}
            </p>
          </div>
        </div>
      </div>

      {/* Info bar */}
      <div className="bg-white border-b border-slate-100 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-6 overflow-x-auto">
          <div className="flex items-center gap-1.5 text-sm shrink-0">
            <Star size={16} fill="currentColor" className="text-amber-500" />
            <span className="font-bold">{restaurant.rating}</span>
            <span className="text-slate-400">(1.2k avis)</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-slate-700 shrink-0">
            <Clock size={16} className="text-orange-500" />
            <span className="font-semibold">{restaurant.deliveryTime} min</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-slate-700 shrink-0">
            <MapPin size={16} className="text-orange-500" />
            <span>{restaurant.distance} km</span>
          </div>
          <div className="text-sm text-slate-700 shrink-0">
            Livraison <span className="font-bold text-orange-600">{formatPrice(restaurant.deliveryFee)}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`shrink-0 px-5 py-2.5 rounded-full font-semibold text-sm transition ${
                activeTab === t.id
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-orange-300"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Grouped dishes */}
        {activeTab === "all" ? (
          <div className="space-y-10">
            {grouped.map((g) => (
              <section key={g.cat}>
                <h2 className="text-2xl font-black text-slate-900 mb-4">
                  {categoryLabel(g.cat)}
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {g.items.map((d) => (
                    <DishCard
                      key={d.id}
                      dish={d}
                      qty={qtyFor(d.id)}
                      onAdd={() => addToCart(d, restaurant.id)}
                      onInc={() => updateQty(d.id, qtyFor(d.id) + 1)}
                      onDec={() => updateQty(d.id, qtyFor(d.id) - 1)}
                      disabled={
                        cartRestaurantId !== null &&
                        cartRestaurantId !== restaurant.id
                      }
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {visibleDishes.map((d) => (
              <DishCard
                key={d.id}
                dish={d}
                qty={qtyFor(d.id)}
                onAdd={() => addToCart(d, restaurant.id)}
                onInc={() => updateQty(d.id, qtyFor(d.id) + 1)}
                onDec={() => updateQty(d.id, qtyFor(d.id) - 1)}
                disabled={
                  cartRestaurantId !== null && cartRestaurantId !== restaurant.id
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function DishCard({
  dish,
  qty,
  onAdd,
  onInc,
  onDec,
  disabled,
}: {
  dish: Dish;
  qty: number;
  onAdd: () => void;
  onInc: () => void;
  onDec: () => void;
  disabled: boolean;
}) {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all flex group">
      <div className="flex-1 p-5 flex flex-col justify-between min-w-0">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            {dish.popular && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 text-[10px] font-bold">
                <Flame size={10} /> Populaire
              </span>
            )}
            {dish.tags?.includes("Vegan") && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                <Leaf size={10} /> Vegan
              </span>
            )}
          </div>
          <h3 className="font-black text-lg text-slate-900 line-clamp-1">{dish.name}</h3>
          <p className="text-sm text-slate-500 mt-1 line-clamp-2 leading-relaxed">
            {dish.description}
          </p>
          <div className="flex items-center gap-3 mt-3 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Star size={12} fill="currentColor" className="text-amber-500" />
              <span className="font-bold text-slate-700">{dish.rating}</span>
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock size={12} /> {dish.prepTime} min
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-black text-orange-600">
            {formatPrice(dish.price)}
          </span>
          {qty === 0 ? (
            <button
              onClick={onAdd}
              disabled={disabled}
              className="h-10 px-4 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-sm shadow-md shadow-orange-200 hover:scale-105 transition flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus size={16} /> Ajouter
            </button>
          ) : (
            <div className="flex items-center gap-3 bg-orange-50 px-2 py-1.5 rounded-full">
              <button
                onClick={onDec}
                className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center text-orange-600 hover:scale-110 transition"
              >
                <Minus size={14} />
              </button>
              <span className="font-black text-slate-900 w-5 text-center">{qty}</span>
              <button
                onClick={onInc}
                className="w-8 h-8 rounded-full bg-orange-500 text-white shadow flex items-center justify-center hover:scale-110 transition"
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="w-36 sm:w-44 shrink-0 bg-slate-100 relative overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        {qty > 0 && (
          <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs font-bold shadow">
            <Check size={14} />
          </div>
        )}
      </div>
    </div>
  );
}
