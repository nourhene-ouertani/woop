export type Dish = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: "entree" | "plat" | "dessert" | "boisson";
  popular?: boolean;
  rating: number;
  prepTime: number; // minutes
  tags?: string[];
};

export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  image: string;
  cover: string;
  rating: number;
  deliveryTime: number; // minutes
  deliveryFee: number;
  distance: number; // km
  tags: string[];
  address: string;
  coords: { lat: number; lng: number };
  dishes: Dish[];
};

export type CartItem = {
  dish: Dish;
  quantity: number;
  restaurantId: string;
};

export type OrderStatus =
  | "created"
  | "paid"
  | "assigned"
  | "picked"
  | "on_the_way"
  | "completed"
  | "cancelled";

export type DomainEvent = {
  id: string;
  type:
    | "order_created"
    | "payment_success"
    | "delivery_assigned"
    | "delivery_picked"
    | "delivery_completed"
    | "order_cancelled";
  timestamp: number;
  service: "restaurant" | "order" | "payment" | "delivery";
  message: string;
  orderId: string;
};

export type Order = {
  id: string;
  restaurantId: string;
  restaurantName: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  createdAt: number;
  customerAddress: string;
  customerCoords: { lat: number; lng: number };
  courier?: Courier;
  estimatedMinutes: number;
  events: DomainEvent[];
};

export type Courier = {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  vehicle: string;
  rating: number;
  coords: { lat: number; lng: number };
};

export type Category = {
  id: string;
  name: string;
  emoji: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  joinedAt: number;
  preferences: {
    notifications: boolean;
    newsletter: boolean;
    favoriteCuisines: string[];
  };
};
