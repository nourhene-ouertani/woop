import { useState } from "react";
import {
  ArrowLeft,
  CreditCard,
  Wallet,
  Banknote,
  MapPin,
  Trash2,
  Plus,
  Minus,
  Lock,
  Shield,
  CheckCircle2,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { RESTAURANTS, CUSTOMER_DEFAULT } from "../data";
import { formatPrice } from "../utils/format";

export function CheckoutPage() {
  const {
    cart,
    cartRestaurantId,
    cartTotal,
    updateQty,
    removeFromCart,
    clearCart,
    placeOrder,
    setPage,
    setSelectedOrderId,
  } = useApp();

  const restaurant = RESTAURANTS.find((r) => r.id === cartRestaurantId);
  const deliveryFee = restaurant?.deliveryFee ?? 0;
  const total = cartTotal + deliveryFee;

  const [address, setAddress] = useState(CUSTOMER_DEFAULT.address);
  const [paymentMethod, setPaymentMethod] = useState<
    "card" | "wallet" | "cash"
  >("card");
  const [cardNumber, setCardNumber] = useState("4242 4242 4242 4242");
  const [processing, setProcessing] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);

  const applyPromo = () => {
    if (promoCode.toUpperCase() === "WOOP10") {
      setDiscount(total * 0.1);
    } else if (promoCode.toUpperCase() === "FIRST") {
      setDiscount(10);
    } else {
      setDiscount(0);
      alert("Code promo invalide. Essayez WOOP10 ou FIRST");
    }
  };

  const finalTotal = Math.max(0, total - discount);

  const submit = () => {
    if (cart.length === 0) return;
    setProcessing(true);
    setTimeout(() => {
      const id = placeOrder(address, paymentMethod);
      setSelectedOrderId(id);
      setPage("tracking");
    }, 600);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-7xl mb-4">🛒</div>
        <h1 className="text-3xl font-black text-slate-900 mb-2">
          Votre panier est vide
        </h1>
        <p className="text-slate-500 mb-6">
          Découvrez nos restaurants et commencez votre commande.
        </p>
        <button
          onClick={() => setPage("home")}
          className="h-12 px-6 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold shadow-lg shadow-orange-200"
        >
          Parcourir les restaurants
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <button
        onClick={() => setPage("home")}
        className="inline-flex items-center gap-2 text-slate-600 hover:text-orange-600 mb-6 text-sm font-semibold"
      >
        <ArrowLeft size={18} /> Continuer mes achats
      </button>

      <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mb-8">
        Finaliser la commande
      </h1>

      <div className="grid lg:grid-cols-[1fr_420px] gap-8">
        {/* Left: form */}
        <div className="space-y-6">
          {/* Restaurant */}
          {restaurant && (
            <div className="bg-white rounded-3xl p-5 border border-slate-100 flex items-center gap-4">
              <img
                src={restaurant.image}
                alt={restaurant.name}
                className="w-16 h-16 rounded-2xl object-cover"
              />
              <div className="flex-1">
                <div className="font-black text-slate-900">{restaurant.name}</div>
                <div className="text-sm text-slate-500">{restaurant.cuisine} · {restaurant.deliveryTime} min</div>
              </div>
            </div>
          )}

          {/* Items */}
          <div className="bg-white rounded-3xl p-5 border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-black text-lg">Votre panier</h2>
              <button
                onClick={clearCart}
                className="text-xs text-slate-400 hover:text-red-500"
              >
                Vider
              </button>
            </div>
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.dish.id}
                  className="flex items-center gap-3 py-2 border-b border-slate-50 last:border-0"
                >
                  <img
                    src={item.dish.image}
                    alt={item.dish.name}
                    className="w-14 h-14 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm line-clamp-1">
                      {item.dish.name}
                    </div>
                    <div className="text-xs text-slate-500">
                      {formatPrice(item.dish.price)}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(item.dish.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="font-bold text-sm w-5 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQty(item.dish.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-full bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600"
                    >
                      <Plus size={12} />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.dish.id)}
                      className="ml-1 w-7 h-7 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 flex items-center justify-center"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="font-bold text-sm text-slate-900 w-16 text-right">
                    {formatPrice(item.dish.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Address */}
          <div className="bg-white rounded-3xl p-5 border border-slate-100">
            <h2 className="font-black text-lg mb-3 flex items-center gap-2">
              <MapPin size={18} className="text-orange-500" /> Adresse de livraison
            </h2>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-orange-400 outline-none text-sm"
            />
            <p className="text-xs text-slate-400 mt-2">
              Le livreur sera informé de cette adresse via le service Delivery.
            </p>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-3xl p-5 border border-slate-100">
            <h2 className="font-black text-lg mb-3 flex items-center gap-2">
              <CreditCard size={18} className="text-emerald-500" /> Mode de paiement
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  { id: "card", label: "Carte", icon: CreditCard, color: "emerald" },
                  { id: "wallet", label: "Woop Pay", icon: Wallet, color: "violet" },
                  { id: "cash", label: "Espèces", icon: Banknote, color: "amber" },
                ] as const
              ).map((p) => {
                const Icon = p.icon;
                const active = paymentMethod === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setPaymentMethod(p.id)}
                    className={`rounded-2xl p-4 border-2 flex flex-col items-center gap-2 transition ${
                      active
                        ? "border-orange-500 bg-orange-50"
                        : "border-slate-200 bg-white hover:border-orange-200"
                    }`}
                  >
                    <Icon
                      size={22}
                      className={active ? "text-orange-600" : "text-slate-500"}
                    />
                    <span className="text-sm font-bold">{p.label}</span>
                  </button>
                );
              })}
            </div>
            {paymentMethod === "card" && (
              <div className="mt-4 space-y-3">
                <input
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="Numéro de carte"
                  className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-orange-400 outline-none text-sm font-mono"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    placeholder="MM/AA"
                    className="h-12 px-4 rounded-xl border border-slate-200 focus:border-orange-400 outline-none text-sm"
                  />
                  <input
                    placeholder="CVC"
                    className="h-12 px-4 rounded-xl border border-slate-200 focus:border-orange-400 outline-none text-sm"
                  />
                </div>
              </div>
            )}
            <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
              <Lock size={12} /> Paiement sécurisé · PCI-DSS
            </div>
          </div>
        </div>

        {/* Right: summary */}
        <div className="lg:sticky lg:top-24 self-start">
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
            <h2 className="font-black text-lg mb-4">Récapitulatif</h2>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Sous-total ({cart.reduce((s, i) => s + i.quantity, 0)} articles)</span>
                <span className="font-semibold">{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Frais de livraison</span>
                <span className="font-semibold">{formatPrice(deliveryFee)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Remise promo</span>
                  <span className="font-semibold">-{formatPrice(discount)}</span>
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 my-4" />

            {/* Promo */}
            <div className="flex gap-2 mb-4">
              <input
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Code promo (WOOP10)"
                className="flex-1 h-10 px-3 rounded-xl border border-slate-200 focus:border-orange-400 outline-none text-sm"
              />
              <button
                onClick={applyPromo}
                className="h-10 px-4 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800"
              >
                OK
              </button>
            </div>

            <div className="flex items-baseline justify-between mb-5">
              <span className="font-bold text-slate-700">Total</span>
              <span className="text-3xl font-black bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">
                {formatPrice(finalTotal)}
              </span>
            </div>

            <button
              onClick={submit}
              disabled={processing}
              className="w-full h-14 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black text-base shadow-xl shadow-orange-200 hover:scale-[1.01] transition disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {processing ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Traitement...
                </>
              ) : (
                <>
                  <Shield size={18} />
                  Commander · {formatPrice(finalTotal)}
                </>
              )}
            </button>

            <div className="mt-4 text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
              <CheckCircle2 size={12} className="text-emerald-500" />
              Commande confirmée sous 30 secondes
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
