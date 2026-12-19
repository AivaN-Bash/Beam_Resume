import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const isVercel = Boolean(process.env.VERCEL);

export default defineConfig({
  base: process.env.NODE_ENV === "production" && !isVercel ? "/Beam_Resume/" : "/",
  plugins: [react()],
});
