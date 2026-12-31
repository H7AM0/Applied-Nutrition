import { useState, useEffect } from "react";
import { Router, Switch, Route, useLocation } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { storage } from "./lib/storage";
import WelcomeModal from "./components/WelcomeModal";
import Navigation from "./components/Navigation";
import HomePage from "./pages/HomePage";
import LecturePage from "./pages/LecturePage";
import FinalRevisionPage from "./pages/FinalRevisionPage";
import FinalExamPage from "./pages/FinalExamPage";
import DoctorRevisionPage from "./pages/DoctorRevisionPage";

const DARK_KEY = "ecu_dark";
const WELCOME_SEEN_KEY = "ecu_applied_nutrition_welcome_seen";

/** Initial theme: the student's saved choice, else their system preference. */
function initialDark(): boolean {
  const saved = storage.getItem(DARK_KEY);
  if (saved !== null) return saved === "1";
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}

export default function App() {
  const [showWelcome, setShowWelcome] = useState(false);
  const [dark, setDark] = useState(initialDark);

  // Show the welcome modal once, on the first visit only.
  useEffect(() => {
    if (!storage.getItem(WELCOME_SEEN_KEY)) setShowWelcome(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    storage.setItem(DARK_KEY, dark ? "1" : "0");
  }, [dark]);

  function handleWelcomeClose() {
    storage.setItem(WELCOME_SEEN_KEY, "1");
    setShowWelcome(false);
  }

  return (
    // Hash routing keeps every page reachable on GitHub Pages:
    // routes live after the #, so refreshes and shared lecture
    // links never hit a server-side 404.
    <Router hook={useHashLocation}>
      <div className="min-h-screen bg-background">
        {showWelcome && <WelcomeModal onClose={handleWelcomeClose} />}
        <Navigation dark={dark} onToggleDark={() => setDark((d) => !d)} />
        <main className="max-w-5xl mx-auto px-4 pb-16">
          <PageSwitch />
        </main>
        <footer className="text-center py-6 text-sm text-muted-foreground border-t border-border mt-8">
          <p className="font-medium">ECU Nursing — Applied Nutrition</p>
          <p className="mt-1">Prepared and organized by ECU Nursing Telegram Channel</p>
          <a
            href="https://t.me/ecu_nursing"
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-2 text-primary hover:underline font-semibold"
          >
            📢 Join ECU Nursing Telegram Channel — t.me/ecu_nursing
          </a>
        </footer>
      </div>
    </Router>
  );
}

/** Route table; the key replays the page fade-in on every navigation. */
function PageSwitch() {
  const [location] = useLocation();

  // Start each page at the top, like a fresh page load.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div key={location} className="page-fade-in">
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/lecture/:id" component={LecturePage} />
        <Route path="/revision" component={FinalRevisionPage} />
        <Route path="/exam" component={FinalExamPage} />
        <Route path="/doctor-revision" component={DoctorRevisionPage} />
        <Route component={HomePage} />
      </Switch>
    </div>
  );
}
