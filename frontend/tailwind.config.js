/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "nova-black": "#04060d",
        "nova-panel": "rgba(10, 18, 34, 0.72)",
        "neon-cyan": "#22f7ff",
        "electric-purple": "#8d4dff",
        "pulse-pink": "#ff4fd8",
        "ion-green": "#48ffb4",
        "star-white": "#f7fbff"
      },
      boxShadow: {
        neon: "0 0 28px rgba(34, 247, 255, 0.32)",
        purple: "0 0 34px rgba(141, 77, 255, 0.28)"
      },
      animation: {
        "float-slow": "floatSlow 8s ease-in-out infinite",
        "pulse-ring": "pulseRing 2.8s ease-out infinite",
        "scan-line": "scanLine 4s linear infinite"
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(-1deg)" },
          "50%": { transform: "translate3d(0, -18px, 0) rotate(1deg)" }
        },
        pulseRing: {
          "0%": { opacity: "0.85", transform: "scale(0.72)" },
          "100%": { opacity: "0", transform: "scale(1.45)" }
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" }
        }
      },
      backgroundImage: {
        "nova-gradient": "linear-gradient(135deg, #22f7ff 0%, #8d4dff 48%, #ff4fd8 100%)"
      }
    }
  },
  plugins: []
};
