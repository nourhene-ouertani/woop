import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Sparkles } from "lucide-react";
import { useApp } from "../context/AppContext";

type Message = {
  id: string;
  from: "user" | "bot";
  text: string;
  at: number;
  suggestions?: string[];
};

type IntentCategory = {
  keywords: string[];
  response: string;
  suggestions?: string[];
  action?: () => void;
};

export function Chatbot({ initialQuestion }: { initialQuestion?: string } = {}) {
  const { setPage, openChatbot } = useApp();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      from: "bot",
      text: "Salam 👋 ! Je suis Woop Assistant, votre guide personnel. Comment puis-je vous aider aujourd'hui ?",
      at: Date.now(),
      suggestions: [
        "Comment commander ?",
        "Suivre ma commande",
        "Codes promo disponibles",
        "Devenir partenaire",
      ],
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-ouvrir le chatbot si une question initiale est fournie (depuis footer)
  useEffect(() => {
    if (initialQuestion && !open) {
      setOpen(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuestion]);

  // Injecter la question initiale après ouverture
  useEffect(() => {
    if (initialQuestion && open) {
      const t = setTimeout(() => sendMsg(initialQuestion), 400);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuestion, open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, open]);

  // Base de connaissances enrichie avec détection d'intention
  const intents: IntentCategory[] = [
    {
      keywords: ["commander", "commande", "première", "débuter", "commencer", "how to order"],
      response: "Commander sur Woop est ultra simple ! 🎯\n\n1️⃣ Cliquez sur 'Commander maintenant' ou 'Explorer'\n2️⃣ Choisissez un restaurant parmi nos 500+ partenaires\n3️⃣ Ajoutez vos plats au panier\n4️⃣ Validez et payez en toute sécurité\n\nC'est tout ! Votre repas arrive en 30 minutes maximum.",
      suggestions: ["Voir les restaurants", "Moyens de paiement", "Délais de livraison"],
      action: () => setPage("home"),
    },
    {
      keywords: ["suivre", "suivi", "tracking", "où est", "livreur", "commande", "gps", "localiser"],
      response: "Le suivi en temps réel est l'une de nos fonctionnalités phares ! 🗺️\n\nUne fois votre commande validée :\n• Accédez à 'Mes commandes' (icône panier)\n• Cliquez sur votre commande active\n• Vous verrez une carte avec :\n  - La position du restaurant\n  - Votre adresse\n  - Le livreur en temps réel (icône scooter animée)\n  - L'ETA (temps estimé d'arrivée)\n\nVous pouvez même contacter le livreur directement !",
      suggestions: ["Voir mes commandes", "Contacter le livreur", "Délais de livraison"],
      action: () => setPage("orders"),
    },
    {
      keywords: ["paiement", "payer", "carte", "espèces", "woop pay", "moyen", "cb", "visa", "mastercard"],
      response: "Nous acceptons 3 moyens de paiement sécurisés 💳\n\n1️⃣ **Carte bancaire** : Visa, Mastercard, cartes tunisiennes\n   - Paiement 100% sécurisé (PCI-DSS)\n   - Chiffrement TLS/AES-256\n\n2️⃣ **Woop Pay** : Portefeuille intégré\n   - Rechargez depuis votre compte\n   - Paiement en 1 clic\n   - Historique des transactions\n\n3️⃣ **Espèces à la livraison**\n   - Payez directement au livreur\n   - Pas de frais supplémentaires",
      suggestions: ["Sécurité des paiements", "Recharger Woop Pay", "Commander maintenant"],
      action: () => setPage("checkout"),
    },
    {
      keywords: ["promo", "code", "réduction", "remise", "first", "woop10", "offre", "bon plan"],
      response: "Voici nos codes promo actifs ! 🎁\n\n🔥 **FIRST** : -20% sur votre 1ère commande\n   → Idéal pour découvrir Woop\n\n🔥 **WOOP10** : -10% toute la semaine\n   → Valable sur tous les restaurants\n\n🚴 **Livraison gratuite** dès 50 DT\n   → Sur une sélection de partenaires\n\n💡 Astuce : Inscrivez-vous à notre newsletter pour recevoir des offres exclusives chaque semaine !",
      suggestions: ["Utiliser un code", "Voir les restaurants", "S'inscrire à la newsletter"],
    },
    {
      keywords: ["annuler", "annulation", "remboursement", "retard", "problème", "erreur"],
      response: "Pas de panique, on gère ! 🛡️\n\n**Annuler une commande :**\n• Allez dans 'Mes commandes'\n• Cliquez sur la commande concernée\n• Bouton 'Annuler la commande'\n• Remboursement sous 48h (carte) ou immédiat (Woop Pay)\n\n**Commande en retard ou problème :**\n• Contactez le livreur directement depuis la page de suivi\n• Ou contactez notre support 7j/7 :\n  - Chat : bouton 'Aide' en bas à gauche\n  - Email : support@woop.tn\n  - Téléphone : +216 71 000 001\n\nNotre politique : satisfait ou relivré !",
      suggestions: ["Contacter le support", "Voir mes commandes", "Politique de remboursement"],
    },
    {
      keywords: ["temps", "délai", "minute", "combien", "livraison", "rapide", "express"],
      response: "Nos délais de livraison sont parmi les plus rapides de Tunisie ! ⚡\n\n📊 **En moyenne : 25-35 minutes**\n\nDétail :\n• Préparation restaurant : 10-20 min\n• Trajet livreur : 10-15 min\n• Buffer : 5 min\n\n🎯 **Garantie Woop Express :**\nSi votre commande dépasse 45 minutes, votre prochaine livraison est OFFERTE !\n\n💡 Le temps estimé est affiché :\n- Sur chaque fiche restaurant\n- Avant de valider la commande\n- En temps réel pendant le suivi",
      suggestions: ["Voir les restaurants rapides", "Commander maintenant", "Suivre une commande"],
    },
    {
      keywords: ["partenaire", "restaurant", "restaurateur", "inscription resto", "devenir partenaire"],
      response: "Bienvenue dans la famille Woop Partners ! 🤝\n\n**Pourquoi rejoindre Woop ?**\n✅ Visibilité auprès de 50 000+ clients actifs\n✅ Dashboard de gestion en temps réel\n✅ Paiement rapide chaque semaine\n✅ Support dédié 7j/7\n✅ Aucun frais d'inscription\n✅ Commission transparente : 20% HT\n\n**Comment s'inscrire ?**\n1. Email : partenaires@woop.tn\n2. Téléphone : +216 71 000 000\n3. Notre équipe vous recontacte sous 24h\n4. Onboarding en 48h\n\nDéjà 500+ restaurants nous font confiance !",
      suggestions: ["Envoyer un email", "Voir les avantages", "Contacter le support"],
      action: () => openChatbot("🤝 Devenir partenaire restaurateur ?"),
    },
    {
      keywords: ["livreur", "coursier", "job", "travail", "devenir livreur", "postuler"],
      response: "Rejoignez l'équipe Woop Riders ! 🛵\n\n**Avantages :**\n✅ Horaires 100% flexibles (choisissez vos créneaux)\n✅ Paiement hebdomadaire garanti\n✅ Bonus heures de pointe (+30%)\n✅ Assurance incluse\n✅ Application livreur intuitive\n✅ Communauté active\n\n**Conditions :**\n• Avoir 18+ ans\n• Véhicule : vélo, scooter ou moto\n• Smartphone Android/iOS\n• Casier judiciaire vierge\n\n**Inscription :**\n📧 Email : livreurs@woop.tn\n📱 Formulaire : woop.tn/livreurs\n⏱️ Onboarding en 48h\n\n1 200+ livreurs nous font déjà confiance !",
      suggestions: ["Postuler maintenant", "Voir les avantages", "Contacter le support"],
      action: () => openChatbot("🛵 Devenir livreur Woop ?"),
    },
    {
      keywords: ["support", "contact", "aide", "problème", "téléphone", "email", "joindre"],
      response: "Notre équipe support est là pour vous ! 🎧\n\n**Horaires :** 7j/7 de 8h à minuit\n\n**Canaux de contact :**\n📧 Email : support@woop.tn\n📞 Téléphone : +216 71 000 001\n💬 Chat : bouton 'Aide' en bas à gauche\n📱 Réseaux sociaux : @WoopTunisie\n\n**Temps de réponse moyen :**\n• Chat : < 2 minutes\n• Email : < 2 heures\n• Téléphone : < 30 secondes\n\n**Urgence ?** Utilisez le chat pour une réponse immédiate !",
      suggestions: ["Ouvrir le chat", "Envoyer un email", "Voir la FAQ"],
    },
    {
      keywords: ["ia", "intelligence", "recommandation", "suggestion", "personnalisé", "algorithme"],
      response: "Notre IA apprend vos goûts pour mieux vous servir ! 🤖\n\n**Comment ça marche ?**\n\n1️⃣ **Analyse de l'historique**\n   - Vos commandes passées\n   - Vos plats préférés\n   - Vos restaurants favoris\n\n2️⃣ **Matching intelligent**\n   - Catégories similaires\n   - Tags communs (healthy, épicé, etc.)\n   - Popularité auprès de profils similaires\n\n3️⃣ **Recommandations personnalisées**\n   - Section 'Pour vous' sur la page d'accueil\n   - Mise à jour après chaque commande\n   - Nouveautés adaptées à vos goûts\n\nPlus vous commandez, plus Woop vous connaît ! 🎯",
      suggestions: ["Voir mes recommandations", "Commander maintenant", "Comment ça marche"],
      action: () => setPage("home"),
    },
    {
      keywords: ["fidélité", "points", "récompense", "programme", "bonus"],
      response: "Le programme de fidélité Woop Rewards ! 🏆\n\n**Gagnez des points à chaque commande :**\n🎯 1 DT dépensé = 10 points\n🎯 Commande > 30 DT = bonus +50 points\n🎯 Avis 5 étoiles = +20 points\n\n**Utilisez vos points :**\n💰 500 points = 5 DT de réduction\n💰 1000 points = livraison gratuite pendant 1 mois\n💰 2000 points = repas offert (valeur 25 DT)\n\n**Niveaux :**\n🥉 Bronze : 0-500 points\n🥈 Silver : 500-2000 points (-5% permanent)\n🥇 Gold : 2000+ points (-10% permanent + accès prioritaire)\n\nConsultez vos points dans 'Mon compte' !",
      suggestions: ["Voir mes points", "Commander pour gagner", "Mon compte"],
      action: () => setPage("account"),
    },
    {
      keywords: ["zone", "disponible", "ville", "tunis", "couverture", "livrez"],
      response: "Woop couvre actuellement Tunis et sa banlieue ! 📍\n\n**Zones de livraison :**\n✅ Tunis Centre (Ville, Lafayette, Belvédère)\n✅ La Marsa, Gammarth, Sidi Bou Saïd\n✅ Carthage, Carthage Byrsa\n✅ Les Berges du Lac 1 & 2\n✅ Ennasr 1 & 2, Menzah\n✅ El Manar, El Menzah\n✅ Mutuelleville, Jardin d'Essai\n✅ Centre Urbain Nord\n\n**Bientôt :**\n🚀 Sousse, Sfax, Bizerte (Q1 2026)\n🚀 Nabeul, Hammamet (Q2 2026)\n\n💡 Entrez votre adresse dans la barre de recherche pour vérifier la disponibilité !",
      suggestions: ["Vérifier mon adresse", "Commander maintenant", "Voir les restaurants"],
    },
    {
      keywords: ["sécurité", "données", "confidentialité", "rgpd", "protection"],
      response: "Votre sécurité est notre priorité absolue ! 🔒\n\n**Données personnelles :**\n🛡️ Chiffrement TLS 1.3 (transit) + AES-256 (stockage)\n🛡️ Conformité loi tunisienne sur la protection des données\n🛡️ Jamais vendues à des tiers\n🛡️ Droit d'accès, rectification, suppression\n\n**Paiements :**\n💳 Certification PCI-DSS niveau 1\n💳 Tokenisation des cartes (jamais stockées)\n💳 3D Secure obligatoire\n\n**Infrastructure :**\n☁️ Hébergement AWS (Francfort)\n☁️ Backups quotidiens\n☁️ Audit sécurité annuel\n\nPolitique complète : woop.tn/confidentialité",
      suggestions: ["Politique de confidentialité", "Contacter le support", "CGU"],
    },
    {
      keywords: ["merci", "super", "génial", "parfait", "excellent", "bravo"],
      response: "Merci beaucoup ! 😊 Ça nous fait super plaisir !\n\nN'hésitez pas si vous avez d'autres questions. L'équipe Woop est là pour vous ! 🙌\n\nBon appétit ! 🍽️",
      suggestions: ["Commander maintenant", "Voir mes commandes", "Autre question"],
    },
    {
      keywords: ["bonjour", "salut", "hello", "hi", "salam", "coucou"],
      response: "Bonjour ! 👋 Ravi de vous voir !\n\nJe suis Woop Assistant, votre guide personnel. Comment puis-je vous aider aujourd'hui ?",
      suggestions: ["Comment commander", "Suivre ma commande", "Voir les promos", "Devenir partenaire"],
    },
  ];

  const findBestMatch = (text: string): IntentCategory | null => {
    const t = text.toLowerCase();
    let bestMatch: IntentCategory | null = null;
    let maxScore = 0;

    for (const intent of intents) {
      let score = 0;
      for (const keyword of intent.keywords) {
        if (t.includes(keyword.toLowerCase())) {
          score += keyword.length; // Longer matches score higher
        }
      }
      if (score > maxScore) {
        maxScore = score;
        bestMatch = intent;
      }
    }

    return maxScore > 0 ? bestMatch : null;
  };

  const sendMsg = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = {
      id: "u" + Date.now(),
      from: "user",
      text,
      at: Date.now(),
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");

    setTimeout(() => {
      const match = findBestMatch(text);
      const botMsg: Message = match
        ? {
            id: "b" + Date.now(),
            from: "bot",
            text: match.response,
            suggestions: match.suggestions,
            at: Date.now(),
          }
        : {
            id: "b" + Date.now(),
            from: "bot",
            text: "Je ne suis pas sûr de comprendre 🤔. Voici quelques suggestions pour vous aider :",
            suggestions: [
              "Comment commander",
              "Suivre ma commande",
              "Codes promo",
              "Contacter le support",
              "Devenir partenaire",
              "Devenir livreur",
            ],
            at: Date.now(),
          };
      setMessages((m) => [...m, botMsg]);
      
      // Execute action if defined
      if (match?.action) {
        setTimeout(match.action, 500);
      }
    }, 600);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMsg(input);
  };

  return (
    <>
      {/* Floating button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 left-6 z-40 flex items-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-2xl hover:scale-105 transition"
          title="Besoin d'aide ?"
        >
          <MessageCircle size={18} />
          <span className="text-sm font-bold">Aide</span>
          <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 woop-pulse" />
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-6 left-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] h-[600px] max-h-[calc(100vh-3rem)] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden woop-slide-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-rose-500 text-white p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
              <Bot size={20} />
            </div>
            <div className="flex-1">
              <div className="font-black flex items-center gap-2">
                Woop Assistant
                <Sparkles size={14} className="text-yellow-300" />
              </div>
              <div className="text-xs text-white/80 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 woop-pulse" />
                IA en ligne · Répond instantanément
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="w-9 h-9 rounded-full hover:bg-white/20 flex items-center justify-center"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50"
          >
            {messages.map((m) => (
              <div key={m.id}>
                <div
                  className={`flex gap-2 ${
                    m.from === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      m.from === "bot"
                        ? "bg-gradient-to-br from-orange-400 to-rose-500 text-white"
                        : "bg-slate-900 text-white"
                    }`}
                  >
                    {m.from === "bot" ? <Bot size={16} /> : <User size={16} />}
                  </div>
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      m.from === "bot"
                        ? "bg-white border border-slate-100 text-slate-700 rounded-tl-sm"
                        : "bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-tr-sm"
                    }`}
                  >
                    {m.text.split("\n").map((line, i) => (
                      <p key={i} className={i > 0 ? "mt-2" : ""}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
                
                {/* Suggestions */}
                {m.from === "bot" && m.suggestions && m.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2 ml-10">
                    {m.suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => sendMsg(s)}
                        className="text-xs px-3 py-2 rounded-full bg-white border border-orange-200 text-orange-700 hover:bg-orange-50 hover:border-orange-400 font-semibold transition shadow-sm"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={submit}
            className="p-3 border-t border-slate-100 bg-white flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Posez votre question..."
              className="flex-1 h-11 px-4 rounded-full bg-slate-100 focus:bg-white border border-transparent focus:border-orange-400 outline-none text-sm"
            />
            <button
              type="submit"
              className="w-11 h-11 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white flex items-center justify-center hover:scale-105 transition"
            >
              <Send size={16} />
            </button>
          </form>

          {/* Footer links */}
          <div className="px-4 py-2 border-t border-slate-100 bg-white flex items-center justify-center gap-4 text-[11px] text-slate-500">
            <button
              onClick={() => {
                setOpen(false);
                setPage("orders");
              }}
              className="hover:text-orange-600 font-semibold"
            >
              Mes commandes
            </button>
            <span>·</span>
            <a
              href="mailto:support@woop.tn"
              className="hover:text-orange-600 font-semibold"
            >
              Email support
            </a>
          </div>
        </div>
      )}
    </>
  );
}
