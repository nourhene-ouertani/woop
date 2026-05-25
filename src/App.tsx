import { AppProvider, useApp } from "./context/AppContext";
import { Navbar } from "./components/Navbar";
import { LandingPage } from "./components/LandingPage";
import { HomePage } from "./components/HomePage";
import { RestaurantPage } from "./components/RestaurantPage";
import { CheckoutPage } from "./components/CheckoutPage";
import { TrackingPage } from "./components/TrackingPage";
import { OrdersPage } from "./components/OrdersPage";
import { LoginPage } from "./components/LoginPage";
import { AccountPage } from "./components/AccountPage";
import { EventsPanel } from "./components/EventsPanel";
import { Chatbot } from "./components/Chatbot";
import { Footer } from "./components/Footer";

function Router() {
  const { page } = useApp();
  switch (page) {
    case "landing":
      return <LandingPage />;
    case "home":
      return <HomePage />;
    case "restaurant":
      return <RestaurantPage />;
    case "checkout":
      return <CheckoutPage />;
    case "tracking":
      return <TrackingPage />;
    case "orders":
      return <OrdersPage />;
    case "login":
      return <LoginPage />;
    case "account":
      return <AccountPage />;
    default:
      return <LandingPage />;
  }
}

function HideChrome({ children }: { children: React.ReactNode }) {
  const { page, chatbotQuestion, closeChatbot } = useApp();
  // Cacher Navbar + Footer globaux sur login ET landing (elles ont les leurs)
  const hideNav = page === "login" || page === "landing";
  return (
    <>
      {!hideNav && <Navbar />}
      <main className="flex-1">{children}</main>
      {!hideNav && <Footer />}
      {!hideNav && <EventsPanel />}
      {/* Chatbot global */}
      <ChatbotWithReset
        initialQuestion={chatbotQuestion}
        onOpened={closeChatbot}
      />
    </>
  );
}

// Wrapper qui passe la question au Chatbot et réinitialise après ouverture
function ChatbotWithReset({
  initialQuestion,
  onOpened,
}: {
  initialQuestion: string | null;
  onOpened: () => void;
}) {
  // On passe la question au Chatbot qui va s'ouvrir et l'injecter
  // Une fois la question transmise, on réinitialise pour éviter les re-ouvertures
  const handleSent = () => {
    // Attendre que le chatbot ait bien reçu et affiché la question
    window.setTimeout(onOpened, 800);
  };

  // Déclenche le reset quand initialQuestion change
  React.useEffect(() => {
    if (initialQuestion) handleSent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuestion]);

  return <Chatbot />;
}

// Import React pour useEffect
import React from "react";

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-full flex flex-col">
        <HideChrome>
          <Router />
        </HideChrome>
      </div>
    </AppProvider>
  );
}
