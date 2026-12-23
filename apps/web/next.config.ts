import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  transpilePackages: ["@tradeflux/ui", "@tradeflux/validation"],
  devIndicators: false,
  poweredByHeader: false,
};
export default nextConfig;
