import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Bell,
  CreditCard,
  LogOut,
  ChevronRight,
  Shield,
  Heart,
  ShoppingBag,
  Gift,
  CheckCircle2,
  Edit3,
  Lock as LockIcon,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data";
import { formatPrice } from "../utils/format";

export function AccountPage() {
  const { user, updateUser, logout, setPage, orders } = useApp();
  const [tab, setTab] = useState<"profile" | "addresses" | "preferences" | "security">("profile");

  if (!user) {
    setTimeout(() => setPage("login"), 0);
    return null;
  }

  const activeOrders = orders.filter(
    (o) => o.status !== "completed" && o.status !== "cancelled"
  ).length;
  const pastOrders = orders.filter(
    (o) => o.status === "completed" || o.status === "cancelled"
  ).length;
  const totalSpent = orders
    .filter((o) => o.status === "completed")
    .reduce((s, o) => s + o.total, 0);

  const tabs = [
    { id: "profile", label: "Profil", icon: User },
    { id: "addresses", label: "Adresses", icon: MapPin },
    { id: "preferences", label: "Préférences", icon: Heart },
    { id: "security", label: "Sécurité", icon: Shield },
  ] as const;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
            Mon compte
          </h1>
          <p className="text-slate-500 mt-1">
            Bonjour {user.name.split(" ")[0]} 👋 — gérez vos informations et préférences.
          </p>
        </div>
        <button
          onClick={() => {
            logout();
          }}
          className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-sm hover:border-red-300 hover:text-red-600 transition"
        >
          <LogOut size={16} />
          Se déconnecter
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <StatCard label="Commandes actives" value={activeOrders} color="orange" />
        <StatCard label="Commandes livrées" value={pastOrders} color="emerald" />
        <StatCard
          label="Total dépensé"
          value={formatPrice(totalSpent)}
          color="violet"
        />
        <StatCard label="Points fidélité" value={Math.floor(totalSpent * 10)} color="rose" />
      </div>

      <div className="grid lg:grid-cols-[260px_1fr] gap-6">
        {/* Sidebar */}
        <aside className="bg-white rounded-3xl border border-slate-100 p-3 h-fit">
          <div className="px-3 py-4 flex items-center gap-3 border-b border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 text-white flex items-center justify-center text-lg font-black">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="font-black text-sm line-clamp-1">{user.name}</div>
              <div className="text-xs text-slate-500 line-clamp-1">{user.email}</div>
            </div>
          </div>
          <nav className="p-2 space-y-1">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
                    active
                      ? "bg-orange-50 text-orange-700"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={16} />
                  {t.label}
                  {active && <ChevronRight size={14} className="ml-auto" />}
                </button>
              );
            })}
            <div className="h-px bg-slate-100 my-2" />
            <button
              onClick={() => setPage("orders")}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              <ShoppingBag size={16} />
              Mes commandes
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50">
              <CreditCard size={16} />
              Paiements
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50">
              <Gift size={16} />
              Codes promo
            </button>
          </nav>
        </aside>

        {/* Main */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8">
          {tab === "profile" && (
            <ProfileForm user={user} updateUser={updateUser} />
          )}
          {tab === "addresses" && (
            <AddressesTab user={user} updateUser={updateUser} />
          )}
          {tab === "preferences" && (
            <PreferencesTab user={user} updateUser={updateUser} />
          )}
          {tab === "security" && <SecurityTab />}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number | string;
  color: "orange" | "emerald" | "violet" | "rose";
}) {
  const colorMap: Record<string, string> = {
    orange: "bg-orange-50 text-orange-700 border-orange-100",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
    violet: "bg-violet-50 text-violet-700 border-violet-100",
    rose: "bg-rose-50 text-rose-700 border-rose-100",
  };
  return (
    <div className={`rounded-2xl p-4 border ${colorMap[color]}`}>
      <div className="text-xs font-semibold uppercase tracking-wider opacity-80">
        {label}
      </div>
      <div className="text-2xl font-black mt-1">{value}</div>
    </div>
  );
}

function ProfileForm({
  user,
  updateUser,
}: {
  user: NonNullable<ReturnType<typeof useApp>["user"]>;
  updateUser: ReturnType<typeof useApp>["updateUser"];
}) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [saved, setSaved] = useState(false);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ name, email, phone });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-black">Informations personnelles</h2>
          <p className="text-sm text-slate-500 mt-1">
            Mettez à jour vos coordonnées.
          </p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 text-emerald-600 font-semibold text-sm woop-fade-up">
            <CheckCircle2 size={16} /> Enregistré
          </div>
        )}
      </div>

      <form onSubmit={save} className="space-y-4 max-w-xl">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-orange-400 to-rose-500 text-white flex items-center justify-center text-3xl font-black">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <button
              type="button"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-sm font-semibold text-slate-700"
            >
              <Edit3 size={14} /> Changer la photo
            </button>
            <p className="text-xs text-slate-400 mt-1">JPG, PNG · max 2 MB</p>
          </div>
        </div>

        <Row label="Nom complet" icon={<User size={16} />}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-orange-400 outline-none text-sm"
          />
        </Row>
        <Row label="Email" icon={<Mail size={16} />}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-orange-400 outline-none text-sm"
          />
        </Row>
        <Row label="Téléphone" icon={<Phone size={16} />}>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-orange-400 outline-none text-sm"
          />
        </Row>
        <Row label="Membre depuis" icon={<Shield size={16} />}>
          <div className="h-12 px-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center text-sm text-slate-600">
            {new Date(user.joinedAt).toLocaleDateString("fr-FR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </Row>

        <div className="pt-4">
          <button
            type="submit"
            className="h-12 px-6 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold shadow-lg shadow-orange-200 hover:scale-[1.01] transition"
          >
            Enregistrer les modifications
          </button>
        </div>
      </form>
    </div>
  );
}

function AddressesTab({
  user,
  updateUser,
}: {
  user: NonNullable<ReturnType<typeof useApp>["user"]>;
  updateUser: ReturnType<typeof useApp>["updateUser"];
}) {
  const [address, setAddress] = useState(user.address);
  const [saved, setSaved] = useState(false);

  const save = () => {
    updateUser({ address });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <h2 className="text-xl font-black mb-1">Mes adresses</h2>
      <p className="text-sm text-slate-500 mb-6">
        Ajoutez plusieurs adresses pour une livraison plus rapide.
      </p>

      <div className="space-y-3 max-w-xl">
        <div className="rounded-2xl border-2 border-orange-300 bg-orange-50/50 p-4 relative">
          <div className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-500 text-white">
            PRINCIPALE
          </div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0">
              <MapPin size={18} />
            </div>
            <div className="flex-1">
              <div className="font-bold">Domicile</div>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="mt-1 w-full text-sm text-slate-600 bg-transparent outline-none"
              />
            </div>
          </div>
        </div>

        <button className="w-full h-16 rounded-2xl border-2 border-dashed border-slate-200 text-slate-500 font-semibold hover:border-orange-300 hover:text-orange-600 transition flex items-center justify-center gap-2">
          <MapPin size={18} /> Ajouter une adresse
        </button>

        <button
          onClick={save}
          className="h-11 px-6 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 flex items-center gap-2"
        >
          {saved ? (
            <>
              <CheckCircle2 size={16} /> Enregistré
            </>
          ) : (
            "Sauvegarder"
          )}
        </button>
      </div>
    </div>
  );
}

function PreferencesTab({
  user,
  updateUser,
}: {
  user: NonNullable<ReturnType<typeof useApp>["user"]>;
  updateUser: ReturnType<typeof useApp>["updateUser"];
}) {
  const [notifications, setNotifications] = useState(user.preferences.notifications);
  const [newsletter, setNewsletter] = useState(user.preferences.newsletter);
  const [favoriteCuisines, setFavoriteCuisines] = useState<string[]>(
    user.preferences.favoriteCuisines
  );

  const toggle = (c: string) => {
    setFavoriteCuisines((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
  };

  const save = () => {
    updateUser({
      preferences: { notifications, newsletter, favoriteCuisines },
    });
    alert("Préférences enregistrées !");
  };

  return (
    <div>
      <h2 className="text-xl font-black mb-1">Préférences</h2>
      <p className="text-sm text-slate-500 mb-6">
        Personnalisez votre expérience Woop et affinez vos recommandations.
      </p>

      <div className="space-y-4 max-w-xl">
        <Toggle
          icon={<Bell size={18} />}
          title="Notifications push"
          desc="Recevez des alertes sur l'avancement de vos commandes."
          value={notifications}
          onChange={setNotifications}
        />
        <Toggle
          icon={<Gift size={18} />}
          title="Newsletter & promos"
          desc="Recevez nos offres exclusives et nouveautés."
          value={newsletter}
          onChange={setNewsletter}
        />

        <div className="pt-4">
          <h3 className="font-bold mb-3">Cuisines favorites</h3>
          <p className="text-xs text-slate-500 mb-3">
            Nous utilisons ces infos pour mieux vous recommander.
          </p>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => {
              const active = favoriteCuisines.includes(c.id);
              return (
                <button
                  key={c.id}
                  onClick={() => toggle(c.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition flex items-center gap-2 ${
                    active
                      ? "bg-slate-900 text-white"
                      : "bg-slate-50 text-slate-700 border border-slate-200 hover:border-orange-300"
                  }`}
                >
                  <span>{c.emoji}</span>
                  {c.name}
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={save}
          className="h-11 px-6 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold shadow-md shadow-orange-200 mt-4"
        >
          Enregistrer
        </button>
      </div>
    </div>
  );
}

function SecurityTab() {
  return (
    <div>
      <h2 className="text-xl font-black mb-1">Sécurité</h2>
      <p className="text-sm text-slate-500 mb-6">
        Protégez votre compte avec un mot de passe solide.
      </p>

      <form className="space-y-4 max-w-xl">
        <Row label="Mot de passe actuel" icon={<Shield size={16} />}>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-orange-400 outline-none text-sm"
          />
        </Row>
        <Row label="Nouveau mot de passe" icon={<LockIcon size={16} />}>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-orange-400 outline-none text-sm"
          />
        </Row>
        <Row label="Confirmer" icon={<LockIcon size={16} />}>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-orange-400 outline-none text-sm"
          />
        </Row>
        <button
          type="button"
          onClick={() => alert("Mot de passe mis à jour")}
          className="h-11 px-6 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800"
        >
          Changer le mot de passe
        </button>
      </form>

      <div className="mt-10 pt-6 border-t border-slate-100">
        <h3 className="font-bold text-red-600">Zone dangereuse</h3>
        <p className="text-sm text-slate-500 mt-1 mb-3">
          La suppression du compte est définitive.
        </p>
        <button className="h-10 px-4 rounded-xl border border-red-200 text-red-600 font-bold text-sm hover:bg-red-50">
          Supprimer mon compte
        </button>
      </div>
    </div>
  );
}

function Row({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
        <span className="text-slate-400">{icon}</span>
        {label}
      </label>
      {children}
    </div>
  );
}

function Toggle({
  icon,
  title,
  desc,
  value,
  onChange,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50">
      <div className="w-10 h-10 rounded-xl bg-white text-orange-600 flex items-center justify-center shrink-0 shadow-sm">
        {icon}
      </div>
      <div className="flex-1">
        <div className="font-bold text-sm">{title}</div>
        <div className="text-xs text-slate-500 mt-0.5">{desc}</div>
      </div>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={`relative w-11 h-6 rounded-full transition shrink-0 ${
          value ? "bg-orange-500" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
            value ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}
