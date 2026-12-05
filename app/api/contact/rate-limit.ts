import { createHmac, randomBytes } from "node:crypto";
import { isIP } from "node:net";

const WINDOW_SECONDS = 600;
const MAX_ATTEMPTS = 5;
const MAX_BUCKETS = 4096;
const buckets = new Map<string, { attempts: number; expiresAt: number }>();
const localSecret = randomBytes(32);

const incrementWithExpiry = `
  local attempts = redis.call('INCR', KEYS[1])
  if attempts == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end
  return attempts
`;

export async function canSendContact(request: Request): Promise<boolean> {
  const header = process.env.CONTACT_TRUSTED_IP_HEADER || "x-real-ip";
  const address = request.headers.get(header)?.split(",").at(-1)?.trim() ?? "";
  const identity = isIP(address) ? address : "unknown";
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const key = createHmac("sha256", redisToken || localSecret).update(identity).digest("hex");

  if (redisUrl && redisToken) {
    const response = await fetch(redisUrl, {
      method: "POST",
      headers: { Authorization: `Bearer ${redisToken}`, "Content-Type": "application/json" },
      body: JSON.stringify(["EVAL", incrementWithExpiry, "1", `shelter:contact:${key}`, WINDOW_SECONDS.toString()]),
      signal: AbortSignal.timeout(3000),
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Contact rate limit unavailable");

    const { result } = await response.json() as { result?: number };
    if (typeof result !== "number") throw new Error("Contact rate limit response invalid");
    return result <= MAX_ATTEMPTS;
  }

  const now = Date.now();
  const bucket = buckets.get(key);
  if (bucket && bucket.expiresAt > now) {
    if (bucket.attempts >= MAX_ATTEMPTS) return false;
    bucket.attempts += 1;
    return true;
  }

  if (buckets.size >= MAX_BUCKETS) {
    for (const [bucketKey, value] of buckets) {
      if (value.expiresAt <= now) buckets.delete(bucketKey);
    }
    if (buckets.size >= MAX_BUCKETS) return false;
  }

  buckets.set(key, { attempts: 1, expiresAt: now + WINDOW_SECONDS * 1000 });
  return true;
}
