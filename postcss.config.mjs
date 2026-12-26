import darkTheme from "./scripts/dark-theme.mjs";
import appleStyle from "./scripts/apple-style.mjs";

const config = {
  // Tailwind first, then the optional Apple style, then the dark theme is
  // generated from the finished CSS (so every Apple rule gets a dark twin too).
  plugins: [
    (await import("@tailwindcss/postcss")).default(),
    appleStyle(),
    darkTheme(),
  ],
};

export default config;
