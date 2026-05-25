import { useState } from "react";
import {
  Mail,
  Lock as LockIcon,
  User,
  Phone,
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { Logo } from "./Logo";

export function LoginPage() {
  const { login, setPage, user } = useApp();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  // Si déjà connecté → rediriger vers account
  if (user) {
    setTimeout(() => setPage("account"), 0);
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      login(email, mode === "signup" ? name : undefined);
      setPage("home");
    }, 700);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] grid lg:grid-cols-2">
      {/* Left — form */}
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <button
            onClick={() => setPage("home")}
            className="mb-8"
          >
            <Logo size={44} tagline="Ça arrive, vite." />
          </button>

          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
            {mode === "login" ? "Bon retour parmi nous 👋" : "Créez votre compte"}
          </h1>
          <p className="mt-2 text-slate-600">
            {mode === "login"
              ? "Connectez-vous pour retrouver vos commandes et vos adresses."
              : "Rejoignez Woop et faites-vous livrer en moins de 30 minutes."}
          </p>

          {/* Tabs */}
          <div className="mt-6 inline-flex p-1 bg-slate-100 rounded-2xl">
            <button
              onClick={() => setMode("login")}
              className={`px-5 py-2 rounded-xl text-sm font-bold transition ${
                mode === "login"
                  ? "bg-white text-slate-900 shadow"
                  : "text-slate-600"
              }`}
            >
              Connexion
            </button>
            <button
              onClick={() => setMode("signup")}
              className={`px-5 py-2 rounded-xl text-sm font-bold transition ${
                mode === "signup"
                  ? "bg-white text-slate-900 shadow"
                  : "text-slate-600"
              }`}
            >
              Inscription
            </button>
          </div>

          <form onSubmit={submit} className="mt-6 space-y-4">
            {mode === "signup" && (
              <Field
                icon={<User size={16} />}
                label="Nom complet"
                value={name}
                onChange={setName}
                placeholder="Jean Dupont"
                required
              />
            )}
            <Field
              icon={<Mail size={16} />}
              label="Email"
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="vous@exemple.com"
              required
            />
            {mode === "signup" && (
              <Field
                icon={<Phone size={16} />}
                label="Téléphone"
                value={phone}
                onChange={setPhone}
                placeholder="+33 6 00 00 00 00"
              />
            )}
            <div>
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Mot de passe
              </label>
              <div className="mt-1.5 relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <LockIcon size={16} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-12 pl-10 pr-11 rounded-xl border border-slate-200 focus:border-orange-400 outline-none text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded accent-orange-500"
                />
                <span className="text-slate-600">Se souvenir de moi</span>
              </label>
              {mode === "login" && (
                <a href="#" className="text-orange-600 font-semibold hover:underline">
                  Mot de passe oublié ?
                </a>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black shadow-lg shadow-orange-200 hover:scale-[1.01] transition flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Chargement...
                </>
              ) : (
                <>
                  {mode === "login" ? "Se connecter" : "Créer mon compte"}
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-xs text-slate-400 font-semibold">OU</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                login("demo@woop.app", "Alex Demo");
                setPage("home");
              }}
              className="h-11 rounded-xl border border-slate-200 hover:border-orange-300 font-bold text-sm text-slate-700 flex items-center justify-center gap-2 transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </button>
            <button
              type="button"
              onClick={() => {
                login("demo@woop.app", "Alex Demo");
                setPage("home");
              }}
              className="h-11 rounded-xl border border-slate-200 hover:border-orange-300 font-bold text-sm text-slate-700 flex items-center justify-center gap-2 transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.41-1.09-.47-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.41C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              Apple
            </button>
          </div>

          <p className="mt-6 text-xs text-center text-slate-500">
            En continuant, vous acceptez nos{" "}
            <a href="#" className="text-orange-600 hover:underline">
              Conditions d'utilisation
            </a>{" "}
            et notre{" "}
            <a href="#" className="text-orange-600 hover:underline">
              Politique de confidentialité
            </a>
            .
          </p>
        </div>
      </div>

      {/* Right — illustration */}
      <div className="hidden lg:block relative overflow-hidden bg-gradient-to-br from-orange-100 via-rose-100 to-amber-100">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-slate-900/20" />

        <div className="relative h-full flex flex-col justify-end p-10 text-white">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur w-fit mb-4">
            <Sparkles size={14} />
            <span className="text-xs font-bold">Nouveau sur Woop</span>
          </div>
          <h2 className="text-4xl font-black leading-tight">
            Votre repas <br />
            en <span className="bg-gradient-to-r from-orange-300 to-rose-300 bg-clip-text text-transparent">3 clics</span>.
          </h2>
          <p className="mt-3 text-white/80 max-w-sm">
            Découvrez plus de 500 restaurants, suivez votre livreur en direct et profitez de recommandations personnalisées.
          </p>

          <div className="mt-8 flex gap-4">
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4">
              <div className="text-2xl font-black">30min</div>
              <div className="text-xs text-white/70">Livraison max</div>
            </div>
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4">
              <div className="text-2xl font-black">4.8★</div>
              <div className="text-xs text-white/70">Note clients</div>
            </div>
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4">
              <div className="text-2xl font-black">-20%</div>
              <div className="text-xs text-white/70">1ère commande</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  icon,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
        {label}
      </label>
      <div className="mt-1.5 relative">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
          {icon}
        </div>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className="w-full h-12 pl-10 pr-4 rounded-xl border border-slate-200 focus:border-orange-400 outline-none text-sm"
        />
      </div>
    </div>
  );
}
