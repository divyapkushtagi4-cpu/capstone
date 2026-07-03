import { motion } from "framer-motion";
import { Check, Power, X } from "lucide-react";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import DashboardShell from "../layouts/DashboardShell.jsx";

const earnings = [
  { day: "Mon", rides: 12, cash: 220 },
  { day: "Tue", rides: 15, cash: 264 },
  { day: "Wed", rides: 10, cash: 188 },
  { day: "Thu", rides: 19, cash: 336 },
  { day: "Fri", rides: 24, cash: 452 },
  { day: "Sat", rides: 28, cash: 530 }
];

export default function DriverDashboard() {
  const [online, setOnline] = useState(true);
  const [requestOpen, setRequestOpen] = useState(true);

  return (
    <DashboardShell title="Driver Console" eyebrow="Drive">
      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <section className="grid gap-5 md:grid-cols-2">
          <div className="glass-panel p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/50">Availability</p>
                <h2 className="mt-1 text-2xl font-black">{online ? "Online" : "Offline"}</h2>
              </div>
              <button onClick={() => setOnline((value) => !value)} className={`toggle ${online ? "toggle-on" : ""}`}>
                <Power className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-6 text-white/60">Socket location updates begin while online and verified.</p>
          </div>

          <div className="glass-panel p-5">
            <p className="text-sm text-white/50">Today</p>
            <h2 className="mt-1 text-4xl font-black">$452</h2>
            <p className="mt-2 text-sm text-ion-green">24 rides completed</p>
          </div>

          <div className="glass-panel p-5 md:col-span-2">
            <h2 className="text-lg font-black">Earnings Pulse</h2>
            <div className="mt-4 h-72">
              <ResponsiveContainer>
                <LineChart data={earnings}>
                  <CartesianGrid stroke="rgba(255,255,255,.08)" />
                  <XAxis dataKey="day" stroke="rgba(255,255,255,.5)" />
                  <YAxis stroke="rgba(255,255,255,.5)" />
                  <Tooltip contentStyle={{ background: "#07111f", border: "1px solid rgba(255,255,255,.12)" }} />
                  <Line type="monotone" dataKey="cash" stroke="#22f7ff" strokeWidth={3} dot={{ fill: "#ff4fd8" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <aside className="space-y-5">
          {requestOpen && (
            <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel p-5 shadow-neon">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black">Incoming Ride</h2>
                <span className="countdown">24</span>
              </div>
              <div className="mt-5 space-y-3 text-sm text-white/70">
                <p>Nova Tower to Aurora Terminal</p>
                <p>3.2 mi pickup · $32.80 fare</p>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button onClick={() => setRequestOpen(false)} className="btn-secondary justify-center">
                  <X className="h-4 w-4" />
                  Reject
                </button>
                <button onClick={() => setRequestOpen(false)} className="btn-primary justify-center">
                  <Check className="h-4 w-4" />
                  Accept
                </button>
              </div>
            </motion.div>
          )}

          <div className="glass-panel p-5">
            <h2 className="text-lg font-black">Ride Volume</h2>
            <div className="mt-4 h-64">
              <ResponsiveContainer>
                <BarChart data={earnings}>
                  <XAxis dataKey="day" stroke="rgba(255,255,255,.5)" />
                  <YAxis stroke="rgba(255,255,255,.5)" />
                  <Tooltip contentStyle={{ background: "#07111f", border: "1px solid rgba(255,255,255,.12)" }} />
                  <Bar dataKey="rides" fill="#8d4dff" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}
