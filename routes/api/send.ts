import { define } from "@/utils.ts";
import { getSubscriptionById } from "@/utils/db.ts";
import { push } from "@/utils/push.ts";
import { z } from "zod";

const SendRequestSchema = z.object({
  msg: z.string().min(1).max(200),
  key: z.string().min(3).max(10),
});

export const handler = define.handlers({
  async POST(ctx) {
    try {
      const body = await ctx.req.json();
      const parsed = SendRequestSchema.parse(body);

      const subscription = await getSubscriptionById(parsed.key);
      if (!subscription) {
        return new Response(JSON.stringify({ error: "Invalid Key" }), {
          status: 401,
          headers: { "Content-Type": "application/json" },
        });
      }

      await push(subscription, JSON.stringify(parsed.msg));

      return new Response(JSON.stringify({ message: "success" }), {
        headers: { "Content-Type": "application/json" },
      });
    } catch (e) {
      const error = e instanceof Error ? e.message : "Failed to send";
      return new Response(JSON.stringify({ error }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});
