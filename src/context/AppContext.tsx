import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useEffect,
  type ReactNode,
} from "react";
import type {
  CartItem,
  Dish,
  DomainEvent,
  Order,
  OrderStatus,
  Courier,
} from "../types";
import { COURIERS, RESTAURANTS, CUSTOMER_DEFAULT } from "../data";

type HistoryEntry = { dishId: string; at: number };

import type { User } from "../types";

type AppContextType = {
  // navigation
  page: "landing" | "home" | "restaurant" | "checkout" | "tracking" | "orders" | "login" | "account";
  setPage: (p: AppContextType["page"]) => void;
  selectedRestaurantId: string | null;
  setSelectedRestaurantId: (id: string | null) => void;
  selectedOrderId: string | null;
  setSelectedOrderId: (id: string | null) => void;

  // auth / user
  user: User | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
  updateUser: (patch: Partial<User>) => void;

  // chatbot
  chatbotQuestion: string | null;
  openChatbot: (question?: string) => void;
  closeChatbot: () => void;

  // cart
  cart: CartItem[];
  addToCart: (dish: Dish, restaurantId: string) => void;
  updateQty: (dishId: string, q: number) => void;
  removeFromCart: (dishId: string) => void;
  clearCart: () => void;
  cartRestaurantId: string | null;
  cartTotal: number;
  cartCount: number;

  // orders
  orders: Order[];
  placeOrder: (customerAddress: string, paymentMethod: string) => string;
  cancelOrder: (orderId: string) => void;

  // events
  events: DomainEvent[];

  // AI / recommendations
  history: HistoryEntry[];
  recommendedDishes: Dish[];
  popularDishes: Dish[];
};

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
};

const uid = () => Math.random().toString(36).slice(2, 10);

export function AppProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<AppContextType["page"]>("landing");
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<
    string | null
  >(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartRestaurantId, setCartRestaurantId] = useState<string | null>(null);

  const [orders, setOrders] = useState<Order[]>([]);
  const [events, setEvents] = useState<DomainEvent[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [chatbotQuestion, setChatbotQuestion] = useState<string | null>(null);
  const openChatbot = useCallback((q?: string) => setChatbotQuestion(q || null), []);
  const closeChatbot = useCallback(() => setChatbotQuestion(null), []);

  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem("woop_user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem("woop_user", JSON.stringify(user));
    else localStorage.removeItem("woop_user");
  }, [user]);

  const login = useCallback((email: string, name?: string) => {
    setUser({
      id: "u-" + Math.random().toString(36).slice(2, 8),
      name: name || email.split("@")[0],
      email,
      phone: "+33 6 00 00 00 00",
      address: "15 avenue Habib Bourguiba, 1000 Tunis",
      joinedAt: Date.now(),
      preferences: {
        notifications: true,
        newsletter: false,
        favoriteCuisines: [],
      },
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setPage("landing");
  }, []);

  const updateUser = useCallback((patch: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
  }, []);

  const timers = useRef<Record<string, number[]>>({});

  // ---------- Cart ----------
  const addToCart: AppContextType["addToCart"] = useCallback(
    (dish, restaurantId) => {
      setCart((prev) => {
        // Si panier contient items d'un autre resto → remplacer
        if (cartRestaurantId && cartRestaurantId !== restaurantId && prev.length > 0) {
          const ok = window.confirm(
            "Votre panier contient des plats d'un autre restaurant. Voulez-vous le remplacer ?"
          );
          if (!ok) return prev;
          setCartRestaurantId(restaurantId);
          return [{ dish, quantity: 1, restaurantId }];
        }
        setCartRestaurantId(restaurantId);
        const existing = prev.find((i) => i.dish.id === dish.id);
        if (existing) {
          return prev.map((i) =>
            i.dish.id === dish.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [...prev, { dish, quantity: 1, restaurantId }];
      });
    },
    [cartRestaurantId]
  );

  const updateQty = useCallback((dishId: string, q: number) => {
    if (q <= 0) {
      setCart((prev) => {
        const next = prev.filter((i) => i.dish.id !== dishId);
        if (next.length === 0) setCartRestaurantId(null);
        return next;
      });
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.dish.id === dishId ? { ...i, quantity: q } : i))
    );
  }, []);

  const removeFromCart = useCallback((dishId: string) => {
    setCart((prev) => {
      const next = prev.filter((i) => i.dish.id !== dishId);
      if (next.length === 0) setCartRestaurantId(null);
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setCartRestaurantId(null);
  }, []);

  const cartTotal = cart.reduce((s, i) => s + i.dish.price * i.quantity, 0);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  // ---------- Events ----------
  const pushEvent = useCallback((e: Omit<DomainEvent, "id" | "timestamp">) => {
    const evt: DomainEvent = {
      ...e,
      id: uid(),
      timestamp: Date.now(),
    };
    setEvents((prev) => [evt, ...prev].slice(0, 50));
    return evt;
  }, []);

  // ---------- Order flow (simulation microservices) ----------
  const advanceOrder = useCallback(
    (orderId: string, status: OrderStatus, courier?: Courier) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                status,
                courier: courier || o.courier,
              }
            : o
        )
      );
    },
    []
  );

  const placeOrder: AppContextType["placeOrder"] = useCallback(
    (customerAddress, paymentMethod) => {
      const restaurant = RESTAURANTS.find((r) => r.id === cartRestaurantId);
      if (!restaurant || cart.length === 0) return "";

      const orderId = "WO-" + uid().toUpperCase();
      const deliveryFee = restaurant.deliveryFee;
      const subtotal = cartTotal;
      const total = subtotal + deliveryFee;

      const newOrder: Order = {
        id: orderId,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        items: [...cart],
        subtotal,
        deliveryFee,
        total,
        status: "created",
        createdAt: Date.now(),
        customerAddress,
        customerCoords: CUSTOMER_DEFAULT.coords,
        estimatedMinutes: restaurant.deliveryTime + 5,
        events: [],
      };

      setOrders((prev) => [newOrder, ...prev]);

      // Record history for recommendations
      setHistory((prev) => [
        ...cart.map((i) => ({ dishId: i.dish.id, at: Date.now() })),
        ...prev,
      ].slice(0, 50));

      // === EVENT 1: order_created (Order Service -> Kafka) ===
      const e1 = pushEvent({
        type: "order_created",
        service: "order",
        message: `Commande ${orderId} créée — ${cart.length} article(s) chez ${restaurant.name}`,
        orderId,
      });
      newOrder.events = [e1];

      // Clear cart
      setCart([]);
      setCartRestaurantId(null);

      // === Simulate async flow ===
      const t: number[] = [];

      // Payment success (Payment Service)
      t.push(
        window.setTimeout(() => {
          const e = pushEvent({
            type: "payment_success",
            service: "payment",
            message: `Paiement ${paymentMethod} confirmé — ${total.toFixed(3)} DT`,
            orderId,
          });
          setOrders((prev) =>
            prev.map((o) =>
              o.id === orderId
                ? { ...o, status: "paid", events: [...o.events, e] }
                : o
            )
          );
        }, 1500)
      );

      // Delivery assigned (Delivery Service)
      t.push(
        window.setTimeout(() => {
          const courier = COURIERS[Math.floor(Math.random() * COURIERS.length)];
          const e = pushEvent({
            type: "delivery_assigned",
            service: "delivery",
            message: `Livreur ${courier.name} assigné (${courier.vehicle})`,
            orderId,
          });
          advanceOrder(orderId, "assigned", courier);
          setOrders((prev) =>
            prev.map((o) =>
              o.id === orderId ? { ...o, events: [...o.events, e] } : o
            )
          );
        }, 3500)
      );

      // Picked up
      t.push(
        window.setTimeout(() => {
          const e = pushEvent({
            type: "delivery_picked",
            service: "restaurant",
            message: "Commande récupérée par le livreur",
            orderId,
          });
          advanceOrder(orderId, "picked");
          setOrders((prev) =>
            prev.map((o) =>
              o.id === orderId ? { ...o, events: [...o.events, e] } : o
            )
          );
        }, 7000)
      );

      // On the way
      t.push(
        window.setTimeout(() => {
          advanceOrder(orderId, "on_the_way");
        }, 10000)
      );

      // Completed
      t.push(
        window.setTimeout(() => {
          const e = pushEvent({
            type: "delivery_completed",
            service: "delivery",
            message: "Livraison terminée — Bon appétit ! 🎉",
            orderId,
          });
          advanceOrder(orderId, "completed");
          setOrders((prev) =>
            prev.map((o) =>
              o.id === orderId ? { ...o, events: [...o.events, e] } : o
            )
          );
        }, 18000)
      );

      timers.current[orderId] = t;
      return orderId;
    },
    [cart, cartRestaurantId, cartTotal, pushEvent, advanceOrder]
  );

  const cancelOrder: AppContextType["cancelOrder"] = useCallback(
    (orderId) => {
      // clear pending timers
      (timers.current[orderId] || []).forEach((t) => clearTimeout(t));
      delete timers.current[orderId];

      const e = pushEvent({
        type: "order_cancelled",
        service: "order",
        message: `Commande ${orderId} annulée par le client`,
        orderId,
      });
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? { ...o, status: "cancelled", events: [...o.events, e] }
            : o
        )
      );
    },
    [pushEvent]
  );

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      Object.values(timers.current).forEach((arr) =>
        arr.forEach((t) => clearTimeout(t))
      );
    };
  }, []);

  // ---------- AI recommendations ----------
  const allDishes = RESTAURANTS.flatMap((r) => r.dishes);
  const restByDishId = new Map<string, typeof RESTAURANTS[number]>();
  RESTAURANTS.forEach((r) => r.dishes.forEach((d) => restByDishId.set(d.id, r)));

  // Plats populaires : priorité aux 4 plats tunisiens phares (couscous, brik, ojja, dorade)
  const popularDishes = [...allDishes]
    .filter((d) => d.popular)
    .sort((a, b) => {
      const aTun = restByDishId.get(a.id)?.cuisine.includes("Tunisien") ? 1 : 0;
      const bTun = restByDishId.get(b.id)?.cuisine.includes("Tunisien") ? 1 : 0;
      if (aTun !== bTun) return bTun - aTun;
      return b.rating - a.rating;
    })
    .slice(0, 8);

  const recommendedDishes = (() => {
    if (history.length === 0) return popularDishes.slice(0, 6);
    // score dishes based on history: same category or same restaurant gets boost
    const orderedDishIds = new Set(history.map((h) => h.dishId));
    const orderedDishes = allDishes.filter((d) => orderedDishIds.has(d.id));
    const orderedCategories = new Set(orderedDishes.map((d) => d.category));
    const orderedTags = new Set(orderedDishes.flatMap((d) => d.tags || []));

    const scored = allDishes
      .filter((d) => !orderedDishIds.has(d.id))
      .map((d) => {
        let score = d.rating * 10;
        if (orderedCategories.has(d.category)) score += 20;
        (d.tags || []).forEach((t) => {
          if (orderedTags.has(t)) score += 8;
        });
        if (d.popular) score += 5;
        return { d, score };
      })
      .sort((a, b) => b.score - a.score);

    return scored.slice(0, 6).map((s) => s.d);
  })();

  return (
    <AppContext.Provider
      value={{
        page,
        setPage,
        selectedRestaurantId,
        setSelectedRestaurantId,
        selectedOrderId,
        setSelectedOrderId,
        user,
        login,
        logout,
        updateUser,
        chatbotQuestion,
        openChatbot,
        closeChatbot,
        cart,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        cartRestaurantId,
        cartTotal,
        cartCount,
        orders,
        placeOrder,
        cancelOrder,
        events,
        history,
        recommendedDishes,
        popularDishes,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
