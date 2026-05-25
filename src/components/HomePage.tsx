import { useState, useMemo } from "react";
import {
  Search,
  MapPin,
  Star,
  Clock,
  TrendingUp,
  Sparkles,
  ChevronRight,
  ArrowRight,
  Flame,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { RESTAURANTS, CATEGORIES } from "../data";
import type { Dish } from "../types";
import { formatPrice } from "../utils/format";

export function HomePage() {
  const {
    setSelectedRestaurantId,
    setPage,
    recommendedDishes,
    popularDishes,
    history,
  } = useApp();
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string | null>(null);

  const dishRestaurantMap = useMemo(() => {
    const m = new Map<string, string>();
    RESTAURANTS.forEach((r) => r.dishes.forEach((d) => m.set(d.id, r.id)));
    return m;
  }, []);

  // Map de correspondance catégorie → mots-clés (gère accents, variantes, sous-catégories)
  const catKeywords: Record<string, string[]> = {
    tunisien: ["tunisien", "tunisienne", "tunisie"],
    turc: ["turc", "turque", "turquie"],
    japonais: ["japonais", "japonaise", "japon"],
    italien: ["italien", "italienne", "italie"],
    francais: ["français", "francais", "française"],
    thai: ["thaï", "thai", "thaïlande", "thailandais"],
    vietnamien: ["vietnamien", "vietnamienne", "vietnam"],
    coreen: ["coréen", "coreen", "corée"],
    marocain: ["marocain", "marocaine", "maroc"],
    libanais: ["libanais", "libanaise", "liban"],
    indien: ["indien", "indienne", "inde"],
    burger: ["américain", "burger", "burgers", "hamburger"],
    healthy: ["healthy", "bio", "vegan", "vegetarien"],
    brunch: ["brunch", "petit-déj", "petit-dej", "matin"],
    smoothies: ["smoothie", "smoothies", "jus"],
    dessert: ["dessert", "desserts", "pâtisserie", "sucré"],
  };

  const filteredRestaurants = RESTAURANTS.filter((r) => {
    const matchesQuery =
      !query ||
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(query.toLowerCase());
    const matchesCat = (() => {
      if (!activeCat) return true;
      const keywords = catKeywords[activeCat] || [activeCat];
      const searchIn = (
        r.cuisine.toLowerCase() +
        " " +
        r.tags.join(" ").toLowerCase()
      );
      return keywords.some((kw) => searchIn.includes(kw));
    })();
    return matchesQuery && matchesCat;
  });

  const openRestaurant = (id: string) => {
    setSelectedRestaurantId(id);
    setPage("restaurant");
  };

  const openDish = (dish: Dish) => {
    const rId = dishRestaurantMap.get(dish.id);
    if (rId) openRestaurant(rId);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50" />
        <div
          className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full opacity-40"
          style={{
            background:
              "radial-gradient(circle, rgba(255,107,53,0.35) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full opacity-40"
          style={{
            background:
              "radial-gradient(circle, rgba(244,63,94,0.25) 0%, transparent 70%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div className="woop-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 backdrop-blur border border-orange-200/60 text-orange-700 text-xs font-semibold mb-5">
              <Sparkles size={14} />
              Livraison en 30 min · Sans minimum de commande
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 leading-[1.05]">
              Commandez.
              <br />
              <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-amber-500 bg-clip-text text-transparent">
                Suivez en direct.
              </span>
              <br />
              Savourez.
            </h1>
            <p className="mt-5 text-lg text-slate-600 max-w-lg leading-relaxed">
              Des plats de vos restaurants préférés livrés chez vous en moins de 30 minutes.
              Suivi temps réel et recommandations personnalisées rien que pour vous.
            </p>

            {/* Search */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl">
              <div className="flex-1 flex items-center gap-2 bg-white rounded-2xl px-4 h-14 shadow-lg shadow-orange-100 border border-orange-100/80">
                <Search size={18} className="text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher un restaurant, une cuisine..."
                  className="flex-1 bg-transparent outline-none text-sm"
                />
                <MapPin size={18} className="text-orange-500" />
                <span className="text-xs text-slate-500 hidden sm:inline">Tunis</span>
              </div>
              <button
                onClick={() => {
                  // Scroller vers la liste des restaurants filtrée par la recherche
                  const target = document.getElementById("restaurants-grid");
                  if (target) {
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                  } else {
                    // Fallback : scroller vers la section des restos
                    document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
                    setTimeout(() => {
                      document.getElementById("restaurants-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }, 300);
                  }
                }}
                className="h-14 px-6 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold shadow-lg shadow-orange-200 hover:scale-[1.02] transition flex items-center justify-center gap-2"
              >
                Explorer
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Stats */}
            <div className="mt-10 flex flex-wrap gap-8 text-sm">
              <div>
                <div className="text-2xl font-black text-slate-900">{RESTAURANTS.length}+</div>
                <div className="text-slate-500">Restaurants partenaires</div>
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900">4.7 ★</div>
                <div className="text-slate-500">Note moyenne</div>
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900">&lt; 30 min</div>
                <div className="text-slate-500">Livraison express</div>
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative woop-fade-up">
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-orange-300 to-rose-400 blur-3xl opacity-30" />
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
                alt="Plat Woop"
                className="relative w-full h-full object-cover rounded-[40px] shadow-2xl"
              />

              {/* Floating card 1 */}
              <div className="absolute -left-6 top-10 bg-white rounded-2xl shadow-xl p-3 pr-5 flex items-center gap-3 woop-float">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                  <Clock size={18} className="text-emerald-600" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Livraison</div>
                  <div className="text-sm font-bold">15-25 min</div>
                </div>
              </div>

              {/* Floating card 2 */}
              <div className="absolute -right-4 bottom-16 bg-white rounded-2xl shadow-xl p-3 pr-5 flex items-center gap-3 woop-float" style={{ animationDelay: "1s" }}>
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                  <Star size={18} className="text-orange-500" fill="currentColor" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Avis</div>
                  <div className="text-sm font-bold">4.8 (2.4k)</div>
                </div>
              </div>

              {/* Floating card 3 */}
              <div className="absolute -left-2 -bottom-4 bg-slate-900 text-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 woop-float" style={{ animationDelay: "1.5s" }}>
                <span className="relative flex w-2.5 h-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </span>
                <div>
                  <div className="text-[10px] text-slate-400">Suivi live</div>
                  <div className="text-xs font-bold">Livreur en route</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promos */}
      <section id="promos" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 woop-pulse" />
              Offres du moment
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              🔥 Les <span className="bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">bons plans</span> Woop
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Profitez d'offres exclusives sur vos restaurants préférés.
            </p>
          </div>
          <button
            onClick={() => setPage("home")}
            className="text-sm font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
          >
            Voir toutes les offres <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {/* Hero promo */}
          <div className="md:col-span-2 rounded-[28px] bg-gradient-to-br from-orange-500 via-rose-500 to-pink-600 p-8 sm:p-10 text-white relative overflow-hidden group hover:shadow-2xl hover:shadow-orange-200 transition-all">
            {/* Decorative circles */}
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-yellow-300/20 blur-2xl" />

            <div className="relative z-10 flex items-start justify-between gap-6 flex-wrap">
              <div className="max-w-md">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-bold mb-4 woop-blink">
                  🔥 Offre limitée · 48h restantes
                </div>
                <h3 className="text-4xl sm:text-5xl font-black leading-[1.05]">
                  -20% <br />
                  <span className="text-white/95 text-2xl sm:text-3xl">sur votre 1ère commande</span>
                </h3>
                <p className="mt-4 text-white/90 text-sm sm:text-base">
                  Utilisez le code promo au moment du paiement et économisez dès aujourd'hui.
                </p>

                <div className="mt-6 flex items-center gap-3 flex-wrap">
                  <div className="bg-white/95 backdrop-blur rounded-xl px-4 h-12 flex items-center gap-3 border border-white/50">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Code</span>
                    <span className="font-mono font-black text-orange-600 tracking-widest">FIRST</span>
                  </div>
                  <button
                    onClick={() => setPage("home")}
                    className="h-12 px-6 rounded-xl bg-slate-900 text-white font-black text-sm hover:bg-slate-800 flex items-center gap-2 transition hover:scale-[1.02]"
                  >
                    Commander
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              <div className="text-[120px] leading-none woop-float select-none drop-shadow-xl">
                🍕
              </div>
            </div>
          </div>

          {/* Side promos */}
          <div className="space-y-4">
            <div className="rounded-[28px] bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-600 p-6 text-white relative overflow-hidden group hover:scale-[1.02] transition-all cursor-pointer">
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/20 px-2.5 py-1 rounded-full backdrop-blur mb-3">
                  🎁 Nouveau
                </div>
                <div className="text-3xl font-black">-10%</div>
                <h4 className="font-black text-lg leading-tight mt-1">Toute la semaine</h4>
                <p className="text-xs text-white/80 mt-2">
                  Code <span className="font-mono bg-white/20 px-1.5 py-0.5 rounded">WOOP10</span>
                </p>
              </div>
              <div className="absolute -bottom-2 -right-2 text-6xl opacity-30 group-hover:scale-110 transition-transform">
                🎉
              </div>
            </div>

            <div className="rounded-[28px] bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 p-6 text-white relative overflow-hidden group hover:scale-[1.02] transition-all cursor-pointer">
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/20 px-2.5 py-1 rounded-full backdrop-blur mb-3">
                  🚴 Livraison
                </div>
                <div className="text-3xl font-black">Gratuite</div>
                <h4 className="font-black text-lg leading-tight mt-1">Dès 50 DT</h4>
                <p className="text-xs text-white/80 mt-2">
                  Sur une sélection de restos partenaires
                </p>
              </div>
              <div className="absolute -bottom-2 -right-2 text-6xl opacity-30 group-hover:scale-110 transition-transform">
                🛵
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
          <button
            onClick={() => setActiveCat(null)}
            className={`shrink-0 px-5 py-3 rounded-2xl border transition font-semibold text-sm ${
              !activeCat
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-700 border-slate-200 hover:border-orange-300"
            }`}
          >
            Tout
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCat(activeCat === c.id ? null : c.id)}
              className={`shrink-0 px-5 py-3 rounded-2xl border transition font-semibold text-sm flex items-center gap-2 ${
                activeCat === c.id
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-700 border-slate-200 hover:border-orange-300"
              }`}
            >
              <span className="text-lg">{c.emoji}</span>
              {c.name}
            </button>
          ))}
        </div>
      </section>

      {/* AI Recommendations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="rounded-3xl bg-gradient-to-br from-violet-50 via-white to-orange-50 border border-violet-100 p-6 sm:p-8">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold mb-2">
                <Sparkles size={12} />
                Recommandé pour vous
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                {history.length > 0
                  ? "Parce que vous aimez..."
                  : "Nos suggestions du moment"}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {history.length > 0
                  ? `Basé sur vos ${history.length} dernière(s) commande(s)`
                  : "Algorithme de recommandation basé sur la popularité et les tendances"}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-violet-700 bg-white px-3 py-1.5 rounded-full border border-violet-200">
              <div className="w-1.5 h-1.5 rounded-full bg-violet-500 woop-pulse" />
              IA active
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {recommendedDishes.slice(0, 6).map((d) => (
              <button
                key={d.id}
                onClick={() => openDish(d)}
                className="group text-left bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-orange-300 hover:shadow-xl transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={d.image}
                    alt={d.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-3">
                  <div className="flex items-center gap-1 text-xs text-amber-600 mb-1">
                    <Star size={12} fill="currentColor" />
                    <span className="font-semibold">{d.rating}</span>
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 line-clamp-1">{d.name}</h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-orange-600 font-black text-sm">{formatPrice(d.price)}</span>
                    <span className="text-[10px] text-slate-500">{d.prepTime} min</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Popular */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-end justify-between mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold mb-2">
              <Flame size={12} />
              Top ventes
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Plats populaires</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {popularDishes.slice(0, 8).map((d) => (
            <button
              key={d.id}
              onClick={() => openDish(d)}
              className="group text-left bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-lg transition-all"
            >
              <div className="aspect-square overflow-hidden bg-slate-100 relative">
                <img
                  src={d.image}
                  alt={d.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-2 left-2 bg-white/90 backdrop-blur px-2 py-0.5 rounded-full text-[10px] font-bold text-orange-600 flex items-center gap-1">
                  <TrendingUp size={10} /> HOT
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-bold text-sm line-clamp-1">{d.name}</h3>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-orange-600 font-black text-sm">{formatPrice(d.price)}</span>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Star size={10} fill="currentColor" className="text-amber-500" /> {d.rating}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Restaurants grid */}
      <section id="restaurants-grid" className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Restaurants près de vous
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {filteredRestaurants.length} restaurant{filteredRestaurants.length > 1 ? "s" : ""} disponible{filteredRestaurants.length > 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {filteredRestaurants.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-slate-100">
            <div className="text-5xl mb-3">🔍</div>
            <p className="text-slate-600">Aucun restaurant ne correspond à votre recherche.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((r) => (
              <button
                key={r.id}
                onClick={() => openRestaurant(r.id)}
                className="group text-left bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                  <img
                    src={r.cover}
                    alt={r.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {r.tags.slice(0, 2).map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur text-[11px] font-bold text-slate-800 shadow"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[11px] font-bold flex items-center gap-1 shadow-lg">
                    <Clock size={11} /> {r.deliveryTime} min
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-black text-lg text-slate-900 line-clamp-1 group-hover:text-orange-600 transition-colors">
                        {r.name}
                      </h3>
                      <p className="text-sm text-slate-500 mt-0.5">
                        {r.cuisine} · {r.distance} km
                      </p>
                    </div>
                    <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg shrink-0">
                      <Star size={13} fill="currentColor" className="text-amber-500" />
                      <span className="font-bold text-sm text-amber-900">{r.rating}</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-slate-100">
                    <span>Livraison {formatPrice(r.deliveryFee)}</span>
                    <span className="flex items-center gap-1 text-orange-600 font-bold group-hover:gap-2 transition-all">
                      Voir le menu <ChevronRight size={14} />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
