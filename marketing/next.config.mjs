if (process.env.VERCEL || process.env.CIVANT_LOCAL_REVIEW || process.env.NEXT_PUBLIC_LOCAL_BOOKING || process.env.NEXT_PUBLIC_LOCAL_REVIEW) {
  throw new Error("Offline static export only");
}
export default {
  output: "export", trailingSlash: true, reactStrictMode: true, poweredByHeader: false,
  pageExtensions: ["ts","tsx"], outputFileTracingRoot: import.meta.dirname,
  images: { unoptimized: true }, productionBrowserSourceMaps: false,
  experimental: { cpus: 2 },
  eslint: { ignoreDuringBuilds: true }
};
