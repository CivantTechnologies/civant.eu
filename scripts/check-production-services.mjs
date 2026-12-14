import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";

// Run only in a held production build. Leave the live form budget and mail
// service untouched. Never print provider responses, endpoints or credentials.
async function verifyServices() {
  const env = process.env;
  if (env.NEXT_PUBLIC_SITE_URL !== "https://civant.eu" ||
      !env.RESEND_API_KEY?.trim() || Buffer.byteLength(env.REPORT_DOWNLOAD_SECRET?.trim() || "") < 32) {
    throw new Error("Production origin, mail or signing configuration is missing or invalid.");
  }

  const custom = env.RATE_LIMIT_REDIS_REST_URL !== undefined || env.RATE_LIMIT_REDIS_REST_TOKEN !== undefined;
  const url = custom ? env.RATE_LIMIT_REDIS_REST_URL : env.KV_REST_API_URL;
  const token = custom ? env.RATE_LIMIT_REDIS_REST_TOKEN : env.KV_REST_API_TOKEN;
  const source = await readFile(new URL("../lib/apiSecurity.ts", import.meta.url), "utf8");
  const lua = source.match(/const RATE_LIMIT_SCRIPT = `([\s\S]*?)`;/)?.[1];
  if (!lua || lua.includes("${")) throw new Error("Unable to isolate the form limiter script.");

  try {
    const endpoint = new URL(url);
    if (!token || endpoint.protocol !== "https:" || endpoint.pathname !== "/" ||
        endpoint.username || endpoint.password || endpoint.search || endpoint.hash) throw new Error();
    const prefix = `civant:build-check:{${randomUUID()}}`;
    const keys = ["global", "client", "recipient"].map((scope) => `${prefix}:${scope}`);
    const attempt = async () => {
      const response = await fetch(endpoint.origin, {
        method: "POST", redirect: "error", signal: AbortSignal.timeout(5000),
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(["EVAL", lua, keys.length, ...keys, 30000, 100, 5, 1]),
      });
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (data.error || !Array.isArray(data.result)) throw new Error();
      return data.result;
    };
    const [allowed, initialDelay] = await attempt();
    const [second, retry] = await attempt();
    if (allowed !== 1 || initialDelay !== 0 || second !== 0 || !Number.isInteger(retry) ||
        retry <= 0 || retry > 30000) throw new Error();
  } catch {
    throw new Error("Production Redis limiter verification failed.");
  }
  console.log("Production origin, mail and signing configuration verified. Redis allowed and limited isolated requests.");
}

if (process.env.VERCEL_ENV === "production") await verifyServices();
