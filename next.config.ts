import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Next 16 blocks /_next CSS+JS when Host is localhost but Origin is a tunnel.
  // Without this, ngrok pages SSR but never hydrate (header/wordmark CSS 403).
  allowedDevOrigins: [
    "99a3-167-103-24-203.ngrok-free.app",
    "dc0c-167-103-24-203.ngrok-free.app",
    "*.ngrok-free.app",
    "**.ngrok-free.app",
    "*.ngrok.io",
    "**.ngrok.io",
    "*.ngrok.app",
    "**.ngrok.app",
  ],
  turbopack: {
    root,
  },
};

export default nextConfig;
