import { useCallback, useEffect, useState } from "preact/hooks";
import { askPermission, subscribeUserToPush } from "@/utils/notifier.ts";
import Navbar from "@/components/Navbar.tsx";
import Intro from "@/components/Intro.tsx";
import RegisterButton from "@/components/RegisterButton.tsx";
import Curl from "@/components/Curl.tsx";
import NotificationList from "@/components/NotificationList.tsx";
import Footer from "@/components/Footer.tsx";

interface Notification {
  body: string;
  timestamp: string;
}

interface UIProps {
  PUBLIC_KEY: string;
}

export default function UI({ PUBLIC_KEY }: UIProps) {
  const [id, setId] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize state from localStorage and set up service worker
  useEffect(() => {
    if (typeof globalThis.window === "undefined") return;

    // Register service worker
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/pwa-sw.js").then(() => {
        console.log("Service Worker registered");
      }).catch((err) => {
        console.error("Service Worker registration failed:", err);
      });
    }

    // Load saved state
    const registered = globalThis.localStorage.getItem("registered");
    if (registered) {
      setId(registered);
    }

    const savedNotifications = globalThis.localStorage.getItem("notifications");
    if (savedNotifications) {
      try {
        setNotifications(JSON.parse(savedNotifications));
      } catch {
        // Invalid JSON, ignore
      }
    }

    // Set up BroadcastChannel for service worker messages
    const channel = new BroadcastChannel("sw-messages");
    channel.addEventListener("message", (event) => {
      console.log("Received push notification:", event.data.data);
      setNotifications((prev) => [
        ...prev,
        {
          body: event.data.data,
          timestamp: new Date().toISOString(),
        },
      ]);
    });

    setIsInitialized(true);

    return () => {
      channel.close();
    };
  }, []);

  // Save notifications to localStorage whenever they change
  useEffect(() => {
    if (!isInitialized || typeof globalThis.window === "undefined") return;
    globalThis.localStorage.setItem(
      "notifications",
      JSON.stringify(notifications),
    );
  }, [notifications, isInitialized]);

  const register = useCallback(async () => {
    if (typeof globalThis.window === "undefined") return;

    const registered = globalThis.localStorage.getItem("registered");
    if (registered) {
      setId(registered);
      return;
    }

    setIsLoading(true);

    try {
      await askPermission();
      const subscription = (await subscribeUserToPush(PUBLIC_KEY)).toJSON();

      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscription }),
      });

      const data = await response.json();

      if (data.id && data.id !== "-1") {
        globalThis.localStorage.setItem("registered", data.id);
        setId(data.id);
      }
    } catch (e) {
      console.error("Registration failed:", e);
    } finally {
      setIsLoading(false);
    }
  }, [PUBLIC_KEY]);

  return (
    <div class="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main class="flex-1">
        {!id
          ? (
            <>
              <Intro />
              <RegisterButton onClick={register} isLoading={isLoading} />
            </>
          )
          : (
            <>
              <Curl id={id} />
              <NotificationList notifications={notifications} />
            </>
          )}
      </main>
      <Footer />
    </div>
  );
}
