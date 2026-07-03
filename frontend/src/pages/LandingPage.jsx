import { motion } from "framer-motion";
import { ArrowRight, Command, Gauge, MapPinned, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import NeonCar from "../components/NeonCar.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const features = [
  { icon: MapPinned, label: "Live spatial matching" },
  { icon: Gauge, label: "Adaptive surge intelligence" },
  { icon: ShieldCheck, label: "Verified luxury fleet" }
];

export default function LandingPage() {
  const { loginAs } = useAuth();

  return (
    <main className="min-h-screen overflow-hidden bg-nova-black text-star-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_26%_18%,rgba(34,247,255,.22),transparent_28%),radial-gradient(circle_at_80%_34%,rgba(141,77,255,.2),transparent_30%),linear-gradient(180deg,#04060d,#08101e_62%,#02040a)]" />
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6">
        <Link to="/" className="flex items-center gap-2 text-lg font-black">
          <Command className="h-5 w-5 text-neon-cyan" />
          UberNova
        </Link>
        <div className="hidden items-center gap-6 text-sm text-white/70 md:flex">
          <a href="#fleet">Fleet</a>
          <a href="#network">Network</a>
          <a href="#ops">Operations</a>
        </div>
        <Link to="/rider" onClick={() => loginAs("rider")} className="btn-primary">
          Launch
          <ArrowRight className="h-4 w-4" />
        </Link>
      </nav>

      <section className="relative mx-auto grid min-h-[calc(100vh-84px)] max-w-7xl items-center gap-8 px-4 pb-14 pt-6 sm:px-6 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-neon-cyan">Next-gen mobility grid</p>
          <h1 className="mt-5 text-5xl font-black leading-[0.96] sm:text-7xl lg:text-8xl">
            UberNova
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
            A cinematic ride network for luminous city travel, real-time dispatch, and high-signal fleet operations.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/rider" onClick={() => loginAs("rider")} className="btn-primary">
              Request a Ride
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/driver" onClick={() => loginAs("driver")} className="btn-secondary">Drive Nova</Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
          className="relative min-h-[420px] lg:min-h-[560px]"
        >
          <div className="absolute inset-0 rounded-[2rem] border border-white/10 bg-white/[0.04] backdrop-blur-2xl" />
          <div className="absolute inset-x-10 top-10 h-56 rounded-full bg-nova-gradient opacity-25 blur-3xl" />
          <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
            <div className="scan-surface" />
            <NeonCar />
          </div>
        </motion.div>

        <div id="fleet" className="absolute bottom-0 left-4 right-4 grid gap-3 sm:left-6 sm:right-6 md:grid-cols-3">
          {features.map(({ icon: Icon, label }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel flex items-center gap-3 p-4"
            >
              <Icon className="h-5 w-5 text-neon-cyan" />
              <span className="text-sm font-semibold">{label}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
