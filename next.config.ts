import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

// This computer's own network addresses, e.g. 192.168.1.5
const networkAddresses = Object.values(networkInterfaces())
  .flatMap((addresses) => addresses ?? [])
  .filter(({ family, internal }) => family === "IPv4" && !internal)
  .map(({ address }) => address);

const nextConfig: NextConfig = {
  // Without this, opening the dev server's "Network" URL loads pages whose
  // buttons and forms don't work. Only affects `next dev`.
  allowedDevOrigins: networkAddresses,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
