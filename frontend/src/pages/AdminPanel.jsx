import { Activity, SlidersHorizontal, UsersRound } from "lucide-react";
import DashboardShell from "../layouts/DashboardShell.jsx";

const users = [
  { name: "Mira Ray", role: "Rider", status: "Verified" },
  { name: "Jon Vale", role: "Driver", status: "Pending" },
  { name: "Asha Noor", role: "Admin", status: "Verified" }
];

const rides = [
  { id: "NV-2041", route: "Nova Tower -> Aurora Terminal", status: "ongoing" },
  { id: "NV-2042", route: "Helix Park -> Ion Market", status: "requested" },
  { id: "NV-2043", route: "Orbit Labs -> North Pier", status: "accepted" }
];

export default function AdminPanel() {
  return (
    <DashboardShell title="Admin Grid" eyebrow="Operate">
      <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="glass-panel p-5">
          <div className="flex items-center gap-3">
            <UsersRound className="h-5 w-5 text-neon-cyan" />
            <h2 className="text-xl font-black">User Management</h2>
          </div>
          <div className="mt-5 overflow-hidden rounded-lg border border-white/10">
            {users.map((user) => (
              <div key={user.name} className="grid grid-cols-3 border-b border-white/10 px-4 py-3 text-sm last:border-0">
                <span className="font-semibold">{user.name}</span>
                <span className="text-white/60">{user.role}</span>
                <span className="text-ion-green">{user.status}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-panel p-5">
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="h-5 w-5 text-pulse-pink" />
            <h2 className="text-xl font-black">Surge Algorithm</h2>
          </div>
          <div className="mt-6 space-y-5">
            <label className="slider-row">
              Demand Weight
              <input type="range" min="0" max="100" defaultValue="68" />
            </label>
            <label className="slider-row">
              Driver Scarcity
              <input type="range" min="0" max="100" defaultValue="74" />
            </label>
            <label className="slider-row">
              Weather Sensitivity
              <input type="range" min="0" max="100" defaultValue="36" />
            </label>
          </div>
        </section>

        <section className="glass-panel p-5 xl:col-span-2">
          <div className="flex items-center gap-3">
            <Activity className="h-5 w-5 text-ion-green" />
            <h2 className="text-xl font-black">Global Active Rides</h2>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {rides.map((ride) => (
              <article key={ride.id} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <p className="text-sm text-white/50">{ride.id}</p>
                <h3 className="mt-2 font-bold">{ride.route}</h3>
                <p className="mt-4 text-xs uppercase tracking-[0.24em] text-neon-cyan">{ride.status}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
