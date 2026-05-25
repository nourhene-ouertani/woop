import { useState } from "react";
import { useApp } from "../context/AppContext";
import { InfoModal } from "./Modal";
import { Logo } from "./Logo";
import { Handshake, Bike, ArrowLeft } from "lucide-react";

export function Footer() {
  const { setPage, openChatbot } = useApp();
  const [modal, setModal] = useState<string | null>(null);

  const scroll = (id: string) => {
    setPage("home");
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleLink = (key: string) => {
    switch (key) {
      case "restaurants":
        scroll("categories");
        break;
      case "tracking":
        setPage("orders");
        break;
      case "wooppay":
        setPage("account");
        break;
      case "ai":
        // Scroll vers section recommandations IA (pas d'id dédié, on scroll en haut)
        setPage("home");
        setTimeout(() => {
          document.getElementById("promos")?.scrollIntoView({ behavior: "smooth" });
        }, 100);
        break;
      case "about":
        scroll("about");
        break;
      case "partner":
        openChatbot("🤝 Devenir partenaire restaurateur ?");
        break;
      case "courier":
        openChatbot("🛵 Devenir livreur Woop ?");
        break;
      case "support":
        openChatbot("📞 Contacter le support ?");
        break;
    }
  };

  return (
    <footer id="about" className="bg-slate-900 text-slate-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Logo size={40} tagline="Ça arrive, vite." />
            <p className="mt-5 text-base text-white font-semibold max-w-md leading-relaxed">
              Commandez votre repas préféré… <br />
              et votre livraison{" "}
              <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent font-black">
                Woop
              </span>{" "}
              est déjà devant votre porte !
            </p>
            <p className="mt-2 text-sm text-slate-400 max-w-md">
              Des restaurants près de chez vous, des livreurs rapides et une expérience gourmande en quelques clics.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition">🌐</a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition">❤️</a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition">@</a>
              <a href="mailto:contact@woop.tn" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition">✉️</a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3 text-sm">Produit</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => handleLink("restaurants")} className="hover:text-white transition text-left">
                  Restaurants
                </button>
              </li>
              <li>
                <button onClick={() => handleLink("tracking")} className="hover:text-white transition text-left">
                  Suivi en direct
                </button>
              </li>
              <li>
                <button onClick={() => handleLink("wooppay")} className="hover:text-white transition text-left">
                  Woop Pay
                </button>
              </li>
              <li>
                <button onClick={() => handleLink("ai")} className="hover:text-white transition text-left">
                  Recommandations IA
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3 text-sm">L'entreprise</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => handleLink("about")} className="hover:text-white transition text-left">
                  À propos
                </button>
              </li>
              <li>
                <button onClick={() => setModal("partner")} className="hover:text-white transition text-left">
                  Devenir partenaire
                </button>
              </li>
              <li>
                <button onClick={() => setModal("courier")} className="hover:text-white transition text-left">
                  Devenir livreur
                </button>
              </li>
              <li>
                <button onClick={() => handleLink("support")} className="hover:text-white transition text-left">
                  Support
                </button>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-white/10">
              <button 
                onClick={() => setPage("landing")}
                className="w-full h-10 px-4 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-sm flex items-center justify-center gap-2 hover:scale-[1.02] transition"
              >
                <ArrowLeft size={16} /> Retour à l'accueil
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div>© 2026 Woop — Fait avec ❤️ pour les gourmands</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Mentions légales</a>
            <a href="#" className="hover:text-white">Confidentialité</a>
            <a href="#" className="hover:text-white">CGU</a>
          </div>
        </div>
      </div>

      {/* Modals */}
      <InfoModal
        open={modal === "partner"}
        onClose={() => setModal(null)}
        title="Devenir partenaire"
        icon={<Handshake size={26} className="text-white" />}
        description="Rejoignez le réseau Woop et augmentez votre chiffre d'affaires avec notre plateforme de livraison."
        items={[
          "Visibilité accrue auprès de milliers de clients",
          "Dashboard de gestion des commandes en temps réel",
          "Paiement rapide chaque semaine",
          "Support dédié 7j/7",
          "Pas de frais d'inscription",
        ]}
        cta={{
          label: "Je veux m'inscrire",
          onClick: () => {
            setModal(null);
            openChatbot("🤝 Devenir partenaire restaurateur ?");
          },
        }}
      />
      <InfoModal
        open={modal === "courier"}
        onClose={() => setModal(null)}
        title="Devenir livreur"
        icon={<Bike size={26} className="text-white" />}
        description="Gagnez de l'argent en livrant des repas à votre rythme. Inscription en 48h."
        items={[
          "Horaires 100% flexibles",
          "Paiement hebdomadaire garanti",
          "Application livreur intuitive",
          "Assurance incluse",
          "Bonus aux heures de pointe",
        ]}
        cta={{
          label: "Postuler maintenant",
          onClick: () => {
            setModal(null);
            openChatbot("🛵 Devenir livreur Woop ?");
          },
        }}
      />
    </footer>
  );
}
