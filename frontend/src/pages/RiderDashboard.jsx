import { motion } from "framer-motion";
import { Bell, CalendarClock, LocateFixed, MapPin, Navigation, Route, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import MapPanel from "../components/MapPanel.jsx";
import DashboardShell from "../layouts/DashboardShell.jsx";

const tiers = [
  { name: "Nova Luxe", multiplier: 1.45, seats: "Executive sedan", base: 89, perKm: 28 },
  { name: "Nova Air", multiplier: 1, seats: "Everyday electric", base: 49, perKm: 18 },
  { name: "Nova Plaid", multiplier: 1.9, seats: "Performance arrival", base: 129, perKm: 42 }
];

const hubliPlaces = [
  { label: "Hubli Railway Station", address: "Hubballi Junction Railway Station, Hubballi, Karnataka", coordinates: [75.144, 15.3507] },
  { label: "KLE Technological University", address: "KLE Technological University, Vidya Nagar, Hubballi, Karnataka", coordinates: [75.1215, 15.3673] },
  { label: "Unkal Lake", address: "Unkal Lake, Hubballi, Karnataka", coordinates: [75.1211, 15.3864] },
  { label: "Urban Oasis Mall", address: "Urban Oasis Mall, Gokul Road, Hubballi, Karnataka", coordinates: [75.117, 15.3719] },
  { label: "Hubli Airport", address: "Hubballi Airport, Gokul Road, Hubballi, Karnataka", coordinates: [75.0849, 15.3617] }
];

export default function RiderDashboard() {
  const [tier, setTier] = useState(tiers[1]);
  const [surge] = useState(1.28);
  const [pickup, setPickup] = useState(hubliPlaces[0]);
  const [dropoff, setDropoff] = useState(hubliPlaces[4]);
  const [rideDate, setRideDate] = useState(new Date().toISOString().slice(0, 10));
  const [rideTime, setRideTime] = useState("18:30");
  const [notice, setNotice] = useState(null);
  const distanceKm = useMemo(() => getDistanceKm(pickup.coordinates, dropoff.coordinates), [pickup, dropoff]);
  const fare = useMemo(() => Math.ceil((tier.base + tier.perKm * distanceKm) * tier.multiplier * surge), [tier, surge, distanceKm]);

  const requestRide = () => {
    const bookingId = `UN-${Math.floor(1000 + Math.random() * 9000)}`;
    setNotice({
      bookingId,
      message: `Ride booked from ${pickup.label} to ${dropoff.label}`,
      meta: `${rideDate} at ${rideTime} - ${distanceKm.toFixed(1)} km - INR ${fare}`
    });
  };

  return (
    <DashboardShell title="Rider Command" eyebrow="Book">
      <div className="grid gap-5 lg:grid-cols-[380px_1fr]">
        <motion.aside initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} className="glass-panel p-5">
          <div className="space-y-4">
            <label className="field-label">Pickup</label>
            <div className="input-shell">
              <LocateFixed className="h-4 w-4 text-neon-cyan" />
              <select value={pickup.label} onChange={(event) => setPickup(findPlace(event.target.value))}>
                {hubliPlaces.map((place) => (
                  <option key={place.label}>{place.label}</option>
                ))}
              </select>
            </div>
            <label className="field-label">Dropoff</label>
            <div className="input-shell">
              <MapPin className="h-4 w-4 text-pulse-pink" />
              <select value={dropoff.label} onChange={(event) => setDropoff(findPlace(event.target.value))}>
                {hubliPlaces.map((place) => (
                  <option key={place.label}>{place.label}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="field-label">Date</label>
                <div className="input-shell">
                  <CalendarClock className="h-4 w-4 text-ion-green" />
                  <input type="date" value={rideDate} onChange={(event) => setRideDate(event.target.value)} />
                </div>
              </div>
              <div>
                <label className="field-label">Time</label>
                <div className="input-shell">
                  <input type="time" value={rideTime} onChange={(event) => setRideTime(event.target.value)} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <p className="field-label">Vehicle Tier</p>
            {tiers.map((item) => (
              <button
                key={item.name}
                onClick={() => setTier(item)}
                className={`tier-row ${tier.name === item.name ? "tier-active" : ""}`}
              >
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.seats}</small>
                </span>
                <span>{item.multiplier.toFixed(2)}x</span>
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center justify-between text-sm text-white/60">
              <span>AI Fare Estimate</span>
              <Sparkles className="h-4 w-4 text-ion-green" />
            </div>
            <div className="mt-2 flex items-end justify-between">
              <p className="text-4xl font-black">INR {fare}</p>
              <p className="text-xs uppercase tracking-[0.24em] text-neon-cyan">{surge}x live</p>
            </div>
            <div className="mt-4 flex items-center justify-between rounded-lg bg-white/[0.05] px-3 py-2 text-sm">
              <span className="flex items-center gap-2 text-white/65">
                <Route className="h-4 w-4 text-neon-cyan" />
                Distance
              </span>
              <strong>{distanceKm.toFixed(1)} km</strong>
            </div>
          </div>

          <button onClick={requestRide} className="btn-primary mt-5 w-full justify-center">
            <Navigation className="h-4 w-4" />
            Request UberNova
          </button>
        </motion.aside>
        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="min-h-[620px]">
          <MapPanel pickup={pickup} dropoff={dropoff} distanceKm={distanceKm} />
        </motion.section>
      </div>
      {notice && (
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="booking-toast">
          <Bell className="h-5 w-5 text-ion-green" />
          <div>
            <p className="font-black">Booking confirmed - {notice.bookingId}</p>
            <p className="text-sm text-white/70">{notice.message}</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-neon-cyan">{notice.meta}</p>
          </div>
        </motion.div>
      )}
    </DashboardShell>
  );
}

function findPlace(label) {
  return hubliPlaces.find((place) => place.label === label) || hubliPlaces[0];
}

function getDistanceKm([lon1, lat1], [lon2, lat2]) {
  const earthRadiusKm = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return Math.max(1, earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function toRad(value) {
  return (value * Math.PI) / 180;
}
