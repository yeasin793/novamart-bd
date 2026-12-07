import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"], theme: { extend: { colors: { ink:"#171717", cream:"#f7f5f0", accent:"#b18a58" } } }, plugins: [] };
export default config;
