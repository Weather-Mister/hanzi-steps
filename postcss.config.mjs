import darkTheme from "./scripts/dark-theme.mjs";

const config = {
  // Tailwind first, then the dark theme is generated from the finished CSS.
  plugins: [
    (await import("@tailwindcss/postcss")).default(),
    darkTheme(),
  ],
};

export default config;
