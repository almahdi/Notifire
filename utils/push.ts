import {
  ApplicationServerKeys,
  generatePushHTTPRequest,
} from "../webpush-webcrypto/webpush.js";

const PUBLIC_KEY = Deno.env.get("PUBLIC_KEY");
const PRIVATE_KEY = Deno.env.get("PRIVATE_KEY");

if (!PUBLIC_KEY || !PRIVATE_KEY) {
  console.warn(
    "VAPID keys not found. Run 'deno task genkeys' to generate them.",
  );
}

let keys: InstanceType<typeof ApplicationServerKeys> | null = null;

async function getKeys() {
  if (keys) return keys;
  if (!PUBLIC_KEY || !PRIVATE_KEY) {
    throw new Error("VAPID keys not configured");
  }
  keys = await ApplicationServerKeys.fromJSON({
    publicKey: PUBLIC_KEY,
    privateKey: PRIVATE_KEY,
  });
  return keys;
}

export async function push(
  subscription: Required<PushSubscriptionJSON>,
  data: string,
) {
  const applicationServerKeys = await getKeys();
  const { headers, body, endpoint } = await generatePushHTTPRequest({
    applicationServerKeys,
    payload: data,
    target: {
      endpoint: subscription.endpoint,
      keys: {
        p256dh: subscription.keys.p256dh,
        auth: subscription.keys.auth,
      },
    },
    adminContact: "mailto:hello@example.com",
    ttl: 90,
  });
  const res = await fetch(endpoint, {
    method: "POST",
    headers,
    body,
  });
  return res.status;
}
