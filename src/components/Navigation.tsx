import { useState } from "react";
import { Link, useLocation } from "wouter";

interface Props {
  dark: boolean;
  onToggleDark: () => void;
}

export default function Navigation({ dark, onToggleDark }: Props) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { to: "/", label: "🏠 Home" },
    { to: "/doctor-revision", label: "📄 مراجعة الدكتور", glow: true },
    { to: "/revision", label: "📋 Final Revision" },
    { to: "/exam", label: "📝 Final Exam" },
    { to: "/search", label: "🔍 بحث" },
    { to: "/flashcards", label: "🃏 فلاش كاردز" },
    { to: "/starred", label: "⭐ الصعبة" },
  ];

  const isActive = (to: string) => {
    if (to === "/") return location === "/";
    return location.startsWith(to);
  };

  return (
    <nav className="sticky top-0 z-40 bg-card/95 backdrop-blur border-b border-border shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-primary text-lg">
          🥗 ECU Applied Nutrition
        </Link>

        {/* Desktop */}
        <div className="hidden sm:flex items-center gap-1">
          {links.map(l => (
            <Link key={l.to} href={l.to}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                isActive(l.to)
                  ? "bg-primary text-primary-foreground"
                  : l.glow
                    ? "text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950 font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a href="https://t.me/ecu_nursing" target="_blank" rel="noreferrer"
            className="ml-2 px-3 py-1.5 rounded-lg text-sm font-medium bg-[#0088cc] text-white hover:bg-[#0077b5] transition-colors">
            📱 Telegram
          </a>
          <button
            onClick={onToggleDark}
            className="ml-2 px-3 py-1.5 rounded-lg text-sm font-medium bg-muted text-foreground hover:bg-border transition-colors"
            title={dark ? "الوضع النهاري" : "الوضع الليلي"} aria-label="Toggle dark mode — الوضع الليلي"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Mobile: dark toggle + hamburger */}
        <div className="sm:hidden flex items-center gap-2">
          <button onClick={onToggleDark} className="p-2 rounded-lg hover:bg-muted text-lg">
            {dark ? "☀️" : "🌙"}
          </button>
          <button className="p-2 rounded-lg hover:bg-muted" onClick={() => setMobileOpen(o => !o)}>
            <div className="w-5 h-0.5 bg-foreground mb-1"></div>
            <div className="w-5 h-0.5 bg-foreground mb-1"></div>
            <div className="w-5 h-0.5 bg-foreground"></div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="sm:hidden bg-card border-t border-border px-4 pb-4 pt-2 space-y-1">
          {links.map(l => (
            <Link key={l.to} href={l.to} onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive(l.to)
                  ? "bg-primary text-primary-foreground"
                  : l.glow
                    ? "text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950 font-semibold"
                    : "text-muted-foreground hover:bg-muted"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a href="https://t.me/ecu_nursing" target="_blank" rel="noreferrer"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium bg-[#0088cc] text-white">
            📱 Join Telegram Channel
          </a>
        </div>
      )}
    </nav>
  );
}
