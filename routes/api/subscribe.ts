import { define } from "@/utils.ts";
import { addSubscription } from "@/utils/db.ts";
import { z } from "zod";

const SubscribeRequestSchema = z.object({
  subscription: z.object({
    endpoint: z.string().url(),
    keys: z.object({
      p256dh: z.string(),
      auth: z.string(),
    }),
  }),
});

export const handler = define.handlers({
  async POST(ctx) {
    try {
      const body = await ctx.req.json();
      const parsed = SubscribeRequestSchema.parse(body);
      const res = await addSubscription(
        parsed.subscription as Required<PushSubscriptionJSON>,
      );
      return new Response(JSON.stringify(res), {
        headers: { "Content-Type": "application/json" },
      });
    } catch (e) {
      const error = e instanceof Error ? e.message : "Invalid request";
      return new Response(JSON.stringify({ error }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});
