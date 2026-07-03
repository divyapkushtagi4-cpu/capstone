import { ExternalLink, MapPinned } from "lucide-react";

const hubliCenter = "Hubballi, Karnataka";

export default function MapPanel({ pickup, dropoff, distanceKm }) {
  const origin = encodeURIComponent(pickup?.address || hubliCenter);
  const destination = encodeURIComponent(dropoff?.address || hubliCenter);
  const embedUrl = `https://maps.google.com/maps?saddr=${origin}&daddr=${destination}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`;

  return (
    <div className="map-shell">
      <iframe
        title="UberNova Hubli Google Map"
        src={embedUrl}
        className="absolute inset-0 h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="map-info glass-panel">
        <div className="flex items-center gap-2">
          <MapPinned className="h-4 w-4 text-neon-cyan" />
          <span className="text-sm font-black">Hubli, Karnataka</span>
        </div>
        <p className="mt-1 text-xs text-white/60">{distanceKm.toFixed(1)} km estimated trip distance</p>
        <a href={directionsUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-neon-cyan">
          Open in Google Maps
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
