import { ShoppingBag, Menu as MenuIcon, X, ClipboardList, User } from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Logo } from "./Logo";

export function Navbar() {
  const { cartCount, setPage, page, orders, user } = useApp();
  const [open, setOpen] = useState(false);

  const active =
    "text-orange-600 font-semibold";
  const base =
    "text-slate-600 hover:text-orange-600 transition-colors font-medium text-sm";

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-orange-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          onClick={() => setPage("home")}
          className="flex items-center group"
        >
          <Logo size={40} tagline="Ça arrive, vite." />
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => setPage("home")}
            className={page === "home" ? active : base}
          >
            Accueil
          </button>
          <button
            onClick={() => setPage("orders")}
            className={page === "orders" ? active : base}
          >
            Mes commandes
          </button>
          <button
            onClick={() => {
              setPage("home");
              setTimeout(() => {
                document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className={base}
          >
            Catégories
          </button>
          <button
            onClick={() => {
              setPage("home");
              setTimeout(() => {
                document.getElementById("promos")?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="text-orange-600 font-semibold text-sm flex items-center gap-1"
          >
            🔥 Promos
          </button>
          <a href="#about" className={base}>
            À propos
          </a>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage("orders")}
            className="hidden sm:flex relative w-10 h-10 rounded-full hover:bg-orange-50 items-center justify-center text-slate-600"
            title="Mes commandes"
          >
            <ClipboardList size={20} />
            {orders.filter((o) => o.status !== "completed" && o.status !== "cancelled").length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500 woop-pulse" />
            )}
          </button>

          <button
            onClick={() => setPage(user ? "account" : "login")}
            className="hidden sm:flex items-center gap-2 h-10 px-3 rounded-full hover:bg-orange-50 text-slate-700 font-semibold text-sm transition"
            title={user ? "Mon compte" : "Se connecter"}
          >
            {user ? (
              <>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-rose-500 text-white flex items-center justify-center text-xs font-black">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="hidden lg:inline">{user.name.split(" ")[0]}</span>
              </>
            ) : (
              <>
                <User size={18} />
                <span className="hidden lg:inline">Connexion</span>
              </>
            )}
          </button>

          <button
            onClick={() => setPage("checkout")}
            className="relative flex items-center gap-2 px-4 h-10 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-semibold shadow-md shadow-orange-200 hover:shadow-lg hover:scale-[1.03] transition"
          >
            <ShoppingBag size={18} />
            <span className="hidden sm:inline text-sm">Panier</span>
            {cartCount > 0 && (
              <span className="ml-1 min-w-[22px] h-[22px] px-1.5 rounded-full bg-white text-orange-600 text-xs font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-10 h-10 rounded-full hover:bg-orange-50 flex items-center justify-center text-slate-600"
          >
            {open ? <X size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-orange-100/60 bg-white">
          <nav className="px-6 py-4 flex flex-col gap-3">
            <button
              onClick={() => { setPage("home"); setOpen(false); }}
              className="text-left py-2 text-slate-700 font-medium"
            >
              Accueil
            </button>
            <button
              onClick={() => { setPage("orders"); setOpen(false); }}
              className="text-left py-2 text-slate-700 font-medium"
            >
              Mes commandes
            </button>
            <button
              onClick={() => { setPage(user ? "account" : "login"); setOpen(false); }}
              className="text-left py-2 text-slate-700 font-medium"
            >
              {user ? "Mon compte" : "Se connecter"}
            </button>
            <a href="#architecture" className="py-2 text-slate-700 font-medium">
              Architecture
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
