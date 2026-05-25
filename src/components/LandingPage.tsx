import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Bike,
  Clock,
  Shield,
  Sparkles,
  Star,
  Check,
  Users,
  Award,
  Store,
  ChevronDown,
  ChevronUp,
  FileText,
  Lock,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { Modal } from "./Modal";
import { Logo } from "./Logo";

// Hook pour animer au scroll (intersection observer)
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{
        transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

export function LandingPage() {
  const { setPage } = useApp();
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [modal, setModal] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const enterApp = () => setPage("login");

  return (
    <div className="bg-white overflow-x-hidden">
      {/* ============ NAVBAR LANDING ============ */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-orange-100/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Logo size={40} tagline="Ça arrive, vite." />
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-orange-600 transition">Fonctionnalités</a>
            <a href="#how" className="hover:text-orange-600 transition">Comment ça marche</a>
            <a href="#reviews" className="hover:text-orange-600 transition">Avis</a>
            <a href="#partners" className="hover:text-orange-600 transition">Partenaires</a>
            <a href="#faq" className="hover:text-orange-600 transition">FAQ</a>
          </nav>
          <button
            onClick={enterApp}
            className="h-10 px-5 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-sm shadow-md shadow-orange-200 hover:scale-[1.03] transition flex items-center gap-2"
          >
            Commander
            <ArrowRight size={16} />
          </button>
        </div>
      </header>

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50" />
        <div className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full opacity-40" style={{ background: "radial-gradient(circle, rgba(255,107,53,0.35) 0%, transparent 70%)" }} />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full opacity-40" style={{ background: "radial-gradient(circle, rgba(244,63,94,0.25) 0%, transparent 70%)" }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 backdrop-blur border border-orange-200/60 text-orange-700 text-xs font-semibold mb-5">
              <Sparkles size={14} />
              Nouveau en Tunisie 🇹🇳
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 leading-[1.05]">
              Votre repas préféré,
              <br />
              <span className="inline-block bg-gradient-to-r from-orange-500 via-rose-500 to-amber-500 bg-clip-text text-transparent woop-float">
                livré en 30 minutes.
              </span>
            </h1>
            <p className="mt-5 text-lg text-slate-600 max-w-lg leading-relaxed">
              Woop connecte les meilleurs restaurants de Tunisie à votre porte. Suivi en direct, paiement sécurisé, recommandations IA personnalisées.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                onClick={enterApp}
                className="h-14 px-8 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black shadow-xl shadow-orange-200 hover:scale-[1.02] transition flex items-center justify-center gap-2 text-base"
              >
                Commander maintenant
                <ArrowRight size={20} />
              </button>
              <a
                href="#how"
                className="h-14 px-8 rounded-2xl bg-white border-2 border-slate-200 text-slate-800 font-bold flex items-center justify-center gap-2 hover:border-orange-300 transition text-base"
              >
                Comment ça marche
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-8 text-sm">
              <div className="hover:scale-105 transition">
                <div className="text-3xl font-black text-slate-900">500+</div>
                <div className="text-slate-500">Restaurants partenaires</div>
              </div>
              <div className="hover:scale-105 transition">
                <div className="text-3xl font-black text-slate-900">50k+</div>
                <div className="text-slate-500">Clients satisfaits</div>
              </div>
              <div className="hover:scale-105 transition">
                <div className="text-3xl font-black text-slate-900">4.8★</div>
                <div className="text-slate-500">Note moyenne</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-orange-300 to-rose-400 blur-3xl opacity-30" />
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
                alt="Woop"
                className="relative w-full h-full object-cover rounded-[40px] shadow-2xl hover:scale-[1.02] transition-transform duration-700"
              />
              <div className="absolute -left-6 top-10 bg-white rounded-2xl shadow-xl p-3 pr-5 flex items-center gap-3 woop-float">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                  <Clock size={18} className="text-emerald-600" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Livraison</div>
                  <div className="text-sm font-bold">15-25 min</div>
                </div>
              </div>
              <div className="absolute -right-4 bottom-16 bg-white rounded-2xl shadow-xl p-3 pr-5 flex items-center gap-3 woop-float" style={{ animationDelay: "1s" }}>
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                  <Star size={18} className="text-orange-500" fill="currentColor" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Avis</div>
                  <div className="text-sm font-bold">4.8 (2.4k)</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FEATURES — 4 avec images de plats ============ */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <Reveal>
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold mb-3">
              Nos services
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900">
              Une expérience <span className="bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">gourmande</span>
            </h2>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              Quatre piliers pour vous offrir le meilleur de la livraison de repas.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: "Des saveurs du monde entier",
              desc: "Tunisien, italien, japonais, turc, libanais, indien… Plus de 500 restaurants partenaires pour satisfaire toutes vos envies, du couscous royal au sushi premium.",
              image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
              badge: "🌍 Multi-cuisine",
            },
            {
              title: "Livraison express en 30 min",
              desc: "Nos livreurs partenaires vous garantissent une livraison rapide et soignée. Suivez votre repas en temps réel sur la carte, depuis la cuisine jusqu'à votre porte.",
              image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
              badge: "⚡ Rapide & fiable",
            },
            {
              title: "Recommandations sur-mesure",
              desc: "Notre intelligence artificielle apprend vos goûts et vous suggère les plats que vous allez adorer. Plus vous commandez, plus Woop vous connaît.",
              image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
              badge: "🤖 IA personnalisée",
            },
            {
              title: "Paiement sécurisé & flexible",
              desc: "Carte bancaire, Woop Pay ou espèces à la livraison. Vos données sont chiffrées et protégées selon les standards internationaux PCI-DSS.",
              image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80",
              badge: "🔒 100% sécurisé",
            },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 120}>
              <div className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 h-full">
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                  <img
                    src={f.image}
                    alt={f.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur text-xs font-bold text-slate-800 shadow">
                    {f.badge}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-black text-xl text-slate-900 mb-2 group-hover:text-orange-600 transition-colors">{f.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section id="how" className="bg-gradient-to-br from-slate-50 to-orange-50/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold mb-3">
                Simple comme bonjour
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-slate-900">
                Comment ça marche ?
              </h2>
              <p className="mt-4 text-lg text-slate-600">4 étapes, 30 minutes, 100% de plaisir.</p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Choisissez", desc: "Parcourez les restaurants et ajoutez vos plats préférés au panier.", emoji: "🍽️" },
              { step: "02", title: "Commandez", desc: "Validez votre commande et payez en toute sécurité en un clic.", emoji: "💳" },
              { step: "03", title: "Suivez", desc: "Regardez votre livreur se déplacer en temps réel sur la carte.", emoji: "🛵" },
              { step: "04", title: "Savourez", desc: "Recevez votre repas chaud à votre porte. Bon appétit !", emoji: "😋" },
            ].map((s, i) => (
              <Reveal key={s.step} delay={i * 150}>
                <div className="relative group">
                  <div className="bg-white rounded-3xl p-6 border border-slate-100 h-full group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-500">
                    <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">{s.emoji}</div>
                    <div className="text-xs font-black text-orange-500 mb-1">ÉTAPE {s.step}</div>
                    <h3 className="font-black text-xl text-slate-900 mb-2">{s.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                  </div>
                  {i < 3 && (
                    <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white items-center justify-center z-10 shadow-lg woop-pulse">
                      <ArrowRight size={14} />
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TOUTE UNE EXPÉRIENCE GOURMANDE ============ */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-rose-500 to-pink-600" />
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-yellow-300/20 blur-3xl" />
        
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center text-white">
          <Reveal>
            <div className="text-6xl mb-6">🍽️</div>
            <h2 className="text-4xl sm:text-6xl font-black leading-tight mb-6">
              Toute une expérience <br />
              <span className="inline-block woop-float">gourmande.</span>
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              De la première bouchée au dernier sourire, Woop transforme chaque repas en un moment inoubliable. Des saveurs authentiques, un service irréprochable, et la magie de la livraison à domicile.
            </p>
            <button
              onClick={enterApp}
              className="mt-10 inline-flex items-center gap-2 h-14 px-8 rounded-2xl bg-white text-orange-600 font-black text-base shadow-2xl hover:scale-[1.03] transition"
            >
              Découvrir nos restaurants
              <ArrowRight size={20} />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ============ STATS — Une communauté qui grandit ============ */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold mb-3">
                Woop en chiffres
              </div>
              <h2 className="text-4xl sm:text-5xl font-black">
                Une communauté qui grandit <br />
                <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">
                  chaque jour
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Store, value: "500+", label: "Restaurants", color: "text-orange-400" },
              { icon: Users, value: "50k+", label: "Clients actifs", color: "text-rose-400" },
              { icon: Bike, value: "1.2k", label: "Livreurs partenaires", color: "text-emerald-400" },
              { icon: Award, value: "4.8★", label: "Note moyenne", color: "text-amber-400" },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.label} delay={i * 100}>
                  <div className="text-center group cursor-default">
                    <div className="inline-flex w-14 h-14 rounded-2xl bg-white/5 items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500">
                      <Icon className={s.color} size={24} />
                    </div>
                    <div className={`text-4xl sm:text-5xl font-black ${s.color} group-hover:scale-105 transition-transform duration-500`}>{s.value}</div>
                    <div className="text-sm text-slate-400 mt-1">{s.label}</div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ REVIEWS ============ */}
      <section id="reviews" className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <Reveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold mb-3">
              ⭐⭐⭐⭐⭐ 4.8/5
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900">
              Ils adorent <span className="bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">Woop</span>
            </h2>
            <p className="mt-4 text-lg text-slate-600">Plus de 12 000 avis 5 étoiles sur les stores.</p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              name: "Salma B.",
              role: "Cliente fidèle · Tunis",
              avatar: "https://i.pravatar.cc/120?img=5",
              text: "Woop a changé mon quotidien ! Le suivi GPS est bluffant et les livreurs sont toujours à l'heure. Le couscous du Carthage arrive chaud comme à la maison 🥰",
            },
            {
              name: "Mohamed K.",
              role: "Gourmand · La Marsa",
              avatar: "https://i.pravatar.cc/120?img=12",
              text: "J'adore la diversité des restos : tunisien, japonais, italien… et l'IA me recommande toujours des plats que je finis par adorer. Merci Woop !",
            },
            {
              name: "Leila T.",
              role: "Maman active · Lac 2",
              avatar: "https://i.pravatar.cc/120?img=32",
              text: "Pratique, rapide, fiable. Je commande pour toute la famille au moins 3 fois par semaine. Les promos FIRST et WOOP10 sont un vrai bonus.",
            },
            {
              name: "Karim D.",
              role: "Restaurateur partenaire",
              avatar: "https://i.pravatar.cc/120?img=33",
              text: "Depuis que je suis sur Woop, mon chiffre d'affaires a augmenté de 40%. Le dashboard est clair et le support toujours disponible.",
            },
            {
              name: "Yasmine H.",
              role: "Étudiante · Ennasr",
              avatar: "https://i.pravatar.cc/120?img=45",
              text: "L'app est magnifique, les prix sont honnêtes et le programme fidélité m'a déjà fait gagner plusieurs repas gratuits. Je recommande 💯",
            },
            {
              name: "Ahmed M.",
              role: "Livreur Woop",
              avatar: "https://i.pravatar.cc/120?img=60",
              text: "Je suis livreur depuis 6 mois. Les horaires flexibles et les paiements hebdo me conviennent parfaitement. La communauté Woop est géniale.",
            },
          ].map((r, i) => (
            <Reveal key={r.name} delay={i * 80}>
              <div className="bg-white rounded-3xl p-6 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 h-full">
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" className="text-amber-500" />
                  ))}
                </div>
                <p className="text-slate-700 leading-relaxed text-sm">"{r.text}"</p>
                <div className="flex items-center gap-3 mt-5 pt-5 border-t border-slate-100">
                  <img src={r.avatar} alt={r.name} className="w-11 h-11 rounded-full object-cover" />
                  <div>
                    <div className="font-black text-sm">{r.name}</div>
                    <div className="text-xs text-slate-500">{r.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ PARTNERS & COURIERS ============ */}
      <section id="partners" className="bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Reveal>
              <div className="rounded-3xl bg-gradient-to-br from-orange-500 to-rose-500 p-8 sm:p-10 text-white relative overflow-hidden h-full group hover:scale-[1.01] transition-transform duration-500">
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
                <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-yellow-300/20 blur-2xl" />
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-bold mb-4">
                    <Store size={14} /> Pour les restaurateurs
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-black leading-tight mb-3">
                    Devenez <br /> partenaire Woop
                  </h3>
                  <p className="text-white/90 leading-relaxed mb-6">
                    Rejoignez 500+ restaurants qui boostent leur CA avec Woop. Inscription gratuite, paiements rapides, support dédié.
                  </p>
                  <ul className="space-y-2 mb-6 text-sm">
                    {["Visibilité auprès de 50k+ clients", "Dashboard temps réel", "Paiement chaque semaine", "Aucun frais d'inscription"].map((x) => (
                      <li key={x} className="flex items-center gap-2">
                        <Check size={16} className="shrink-0" /> {x}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="mailto:partenaires@woop.tn"
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-white text-orange-600 font-black hover:scale-[1.02] transition"
                  >
                    Devenir partenaire <ArrowRight size={18} />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 p-8 sm:p-10 text-white relative overflow-hidden h-full group hover:scale-[1.01] transition-transform duration-500">
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
                <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-cyan-300/20 blur-2xl" />
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-bold mb-4">
                    <Bike size={14} /> Pour les livreurs
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-black leading-tight mb-3">
                    Devenez <br /> livreur Woop
                  </h3>
                  <p className="text-white/90 leading-relaxed mb-6">
                    Gagnez de l'argent à votre rythme. Horaires flexibles, paiements hebdomadaires, inscription en 48h.
                  </p>
                  <ul className="space-y-2 mb-6 text-sm">
                    {["Horaires 100% flexibles", "Paiement chaque semaine", "Bonus heures de pointe", "Assurance incluse"].map((x) => (
                      <li key={x} className="flex items-center gap-2">
                        <Check size={16} className="shrink-0" /> {x}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="mailto:livreurs@woop.tn"
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-white text-emerald-600 font-black hover:scale-[1.02] transition"
                  >
                    Postuler <ArrowRight size={18} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
        <Reveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold mb-3">
              Questions fréquentes
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900">
              Vous avez des questions ?
            </h2>
            <p className="mt-4 text-lg text-slate-600">On a les réponses.</p>
          </div>
        </Reveal>

        <div className="space-y-3">
          {[
            { q: "Comment passer ma première commande ?", a: "Cliquez sur 'Commander maintenant', choisissez un restaurant, ajoutez vos plats au panier, validez et payez. C'est aussi simple que ça !" },
            { q: "Quels sont les délais de livraison ?", a: "En moyenne 25-35 minutes selon le restaurant et votre localisation. Vous voyez le temps estimé avant de commander." },
            { q: "Quels moyens de paiement acceptez-vous ?", a: "Carte bancaire (Visa, Mastercard), Woop Pay (portefeuille intégré), et paiement en espèces à la livraison." },
            { q: "Comment suivre ma commande ?", a: "Une fois la commande validée, vous accédez à une carte avec le livreur en temps réel. Vous pouvez aussi contacter le livreur directement." },
            { q: "Que faire si ma commande arrive en retard ou endommagée ?", a: "Contactez notre support 7j/7 via le chat ou par téléphone. Nous remboursons ou relivrons selon le cas." },
            { q: "Woop est-il disponible dans ma ville ?", a: "Woop est actuellement disponible à Tunis et sa banlieue (La Marsa, Carthage, Lac, Ennasr, Manar, etc.). Nous nous étendons bientôt !" },
          ].map((item, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:border-orange-200 transition-colors">
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-slate-50 transition"
                >
                  <span className="font-bold text-slate-900">{item.q}</span>
                  {faqOpen === i ? <ChevronUp size={18} className="text-orange-500 shrink-0" /> : <ChevronDown size={18} className="text-slate-400 shrink-0" />}
                </button>
                {faqOpen === i && (
                  <div className="px-5 pb-5 text-slate-600 text-sm leading-relaxed woop-fade-up">
                    {item.a}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ CONVENTIONS / LEGAL ============ */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200 text-slate-700 text-xs font-bold mb-3">
                <FileText size={12} /> Transparence & confiance
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
                Nos engagements
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              { key: "cgu", icon: FileText, title: "Conditions générales", desc: "Règles d'utilisation de la plateforme Woop." },
              { key: "privacy", icon: Lock, title: "Confidentialité", desc: "Comment nous protégeons vos données personnelles." },
              { key: "legal", icon: Shield, title: "Mentions légales", desc: "Informations légales sur Woop et ses services." },
            ].map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.key} delay={i * 100}>
                  <button
                    onClick={() => setModal(c.key)}
                    className="text-left bg-white rounded-3xl p-6 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 w-full h-full"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                      <Icon size={22} className="text-slate-700" />
                    </div>
                    <h3 className="font-black text-lg text-slate-900 mb-1">{c.title}</h3>
                    <p className="text-sm text-slate-600 mb-3">{c.desc}</p>
                    <span className="text-sm font-bold text-orange-600 flex items-center gap-1">
                      Lire <ArrowRight size={14} />
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-rose-500 to-pink-600 py-20">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-yellow-300/20 blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
          <Reveal>
            <div className="text-6xl mb-4">🍽️</div>
            <h2 className="text-4xl sm:text-6xl font-black leading-tight">
              Prêt à vous régaler ?
            </h2>
            <p className="mt-4 text-xl text-white/90 max-w-2xl mx-auto">
              Rejoignez 50 000+ Tunisiens qui se font livrer leurs plats préférés chaque semaine.
            </p>
            <button
              onClick={enterApp}
              className="mt-8 inline-flex items-center gap-2 h-16 px-10 rounded-2xl bg-white text-orange-600 font-black text-lg shadow-2xl hover:scale-[1.03] transition"
            >
              Entrer dans Woop
              <ArrowRight size={22} />
            </button>
            <p className="mt-4 text-sm text-white/70">
              Première commande ? Code <span className="font-mono bg-white/20 px-2 py-0.5 rounded">FIRST</span> = -20%
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ FOOTER LANDING ============ */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <Logo size={40} tagline="Ça arrive, vite." />
              <p className="mt-5 text-base text-white font-semibold max-w-md">
                La livraison de repas nouvelle génération en Tunisie.
              </p>
              <p className="mt-2 text-sm text-slate-400">
                © 2026 Woop — Tous droits réservés.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3 text-sm">Produit</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={enterApp} className="hover:text-white transition text-left">Commander</button></li>
                <li><a href="#features" className="hover:text-white transition">Fonctionnalités</a></li>
                <li><a href="#how" className="hover:text-white transition">Comment ça marche</a></li>
                <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3 text-sm">Légal</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setModal("cgu")} className="hover:text-white transition text-left">CGU</button></li>
                <li><button onClick={() => setModal("privacy")} className="hover:text-white transition text-left">Confidentialité</button></li>
                <li><button onClick={() => setModal("legal")} className="hover:text-white transition text-left">Mentions légales</button></li>
                <li><a href="mailto:support@woop.tn" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

      {/* ============ MODALS LEGAL ============ */}
      <Modal open={modal === "cgu"} onClose={() => setModal(null)} title="Conditions générales d'utilisation" icon={<FileText size={26} className="text-white" />}>
        <div className="text-sm text-slate-600 space-y-3 max-h-96 overflow-y-auto pr-2">
          <p><strong>Article 1 — Objet.</strong> Les présentes CGU régissent l'utilisation de la plateforme Woop, service de livraison de repas proposé par Woop Tunisie SARL.</p>
          <p><strong>Article 2 — Inscription.</strong> L'utilisateur s'engage à fournir des informations exactes lors de la création de son compte.</p>
          <p><strong>Article 3 — Commandes.</strong> Toute commande passée sur Woop est ferme et définitive après confirmation du paiement.</p>
          <p><strong>Article 4 — Livraison.</strong> Les délais de livraison sont indicatifs. Woop s'engage à faire son possible pour les respecter.</p>
          <p><strong>Article 5 — Prix.</strong> Les prix sont affichés en dinars tunisiens (DT) TTC et incluent les frais de livraison le cas échéant.</p>
          <p><strong>Article 6 — Annulation.</strong> L'utilisateur peut annuler sa commande tant qu'elle n'a pas été prise en charge par le restaurant.</p>
          <p><strong>Article 7 — Responsabilité.</strong> Woop agit en tant qu'intermédiaire entre le client et le restaurant partenaire.</p>
          <p><strong>Article 8 — Droit applicable.</strong> Les présentes CGU sont soumises au droit tunisien.</p>
        </div>
      </Modal>

      <Modal open={modal === "privacy"} onClose={() => setModal(null)} title="Politique de confidentialité" icon={<Lock size={26} className="text-white" />}>
        <div className="text-sm text-slate-600 space-y-3 max-h-96 overflow-y-auto pr-2">
          <p><strong>Collecte des données.</strong> Nous collectons uniquement les données nécessaires à la prestation (nom, adresse, téléphone, historique de commandes).</p>
          <p><strong>Utilisation.</strong> Vos données servent à traiter vos commandes, vous recommander des plats, et améliorer le service.</p>
          <p><strong>Partage.</strong> Nous ne vendons jamais vos données. Elles sont partagées uniquement avec le restaurant et le livreur dans le cadre de la commande.</p>
          <p><strong>Sécurité.</strong> Toutes les données sont chiffrées (TLS, AES-256). Les paiements sont conformes PCI-DSS.</p>
          <p><strong>Droits.</strong> Conformément à la loi tunisienne, vous disposez d'un droit d'accès, de rectification et de suppression de vos données.</p>
          <p><strong>Cookies.</strong> Nous utilisons des cookies pour améliorer votre expérience. Vous pouvez les désactiver dans votre navigateur.</p>
          <p><strong>Contact :</strong> privacy@woop.tn</p>
        </div>
      </Modal>

      <Modal open={modal === "legal"} onClose={() => setModal(null)} title="Mentions légales" icon={<Shield size={26} className="text-white" />}>
        <div className="text-sm text-slate-600 space-y-3 max-h-96 overflow-y-auto pr-2">
          <p><strong>Raison sociale :</strong> Woop Tunisie SARL</p>
          <p><strong>Capital :</strong> 100 000 TND</p>
          <p><strong>Siège social :</strong> 15 avenue Habib Bourguiba, 1000 Tunis, Tunisie</p>
          <p><strong>Registre du commerce :</strong> B0123456789</p>
          <p><strong>Matricule fiscale :</strong> 1234567/A/M/000</p>
          <p><strong>Directeur de publication :</strong> M. Ahmed Ben Salah</p>
          <p><strong>Téléphone :</strong> +216 71 000 000</p>
          <p><strong>Email :</strong> contact@woop.tn</p>
          <p><strong>Hébergeur :</strong> AWS Cloud, région eu-west-3</p>
          <p><strong>Propriété intellectuelle :</strong> L'ensemble du contenu (textes, images, logos) est la propriété exclusive de Woop Tunisie SARL.</p>
        </div>
      </Modal>
    </div>
  );
}
