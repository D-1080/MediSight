import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],                         // use .dark on <html> or <body>
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius, 12px)",
        xl: "calc(var(--radius, 12px) + 4px)",
        "2xl": "calc(var(--radius, 12px) + 8px)"
      }
    }
  },
  plugins: [animate]                           // matches your globals.css @plugin usage
};

export default config;
