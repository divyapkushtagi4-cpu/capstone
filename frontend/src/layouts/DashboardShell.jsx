import { Car, Command, LogOut, Shield, UserRound } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const navItems = [
  { to: "/rider", label: "Rider", icon: UserRound },
  { to: "/driver", label: "Driver", icon: Car },
  { to: "/admin", label: "Admin", icon: Shield }
];

export default function DashboardShell({ children, title, eyebrow }) {
  const { user, loginAs } = useAuth();

  return (
    <main className="min-h-screen bg-nova-black text-star-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(34,247,255,.18),transparent_28%),radial-gradient(circle_at_75%_10%,rgba(255,79,216,.12),transparent_30%),linear-gradient(180deg,#04060d,#07111f)]" />
      <header className="sticky top-0 z-30 border-b border-white/10 bg-nova-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2 text-lg font-black tracking-wide">
            <Command className="h-5 w-5 text-neon-cyan" />
            UberNova
          </Link>
          <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => loginAs(label.toLowerCase())}
                className={({ isActive }) =>
                  `flex h-10 items-center gap-2 rounded-full px-3 text-sm transition ${
                    isActive ? "bg-white text-nova-black" : "text-white/70 hover:text-white"
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{label}</span>
              </NavLink>
            ))}
          </nav>
          <button className="icon-btn" aria-label="Logout">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neon-cyan">{eyebrow}</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <h1 className="text-3xl font-black sm:text-4xl">{title}</h1>
          <p className="text-sm text-white/50">{user?.name}</p>
        </div>
        <div className="mt-6">{children}</div>
      </section>
    </main>
  );
}
