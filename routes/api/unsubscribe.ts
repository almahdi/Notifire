import { define } from "@/utils.ts";
import {
  deleteSubscriptionByAuthKey,
  getSubscriptionIdByAuthKey,
} from "@/utils/db.ts";
import { z } from "zod";

const UnsubscribeRequestSchema = z.object({
  subscription: z.object({
    keys: z.object({
      auth: z.string(),
    }),
  }),
});

export const handler = define.handlers({
  async POST(ctx) {
    try {
      const body = await ctx.req.json();
      const parsed = UnsubscribeRequestSchema.parse(body);
      const id = await getSubscriptionIdByAuthKey(parsed.subscription.keys.auth);

      if (!id) {
        return new Response(
          JSON.stringify({ success: false, message: "Subscription not found" }),
          {
            status: 404,
            headers: { "Content-Type": "application/json" },
          },
        );
      }

      const res = await deleteSubscriptionByAuthKey(
        parsed.subscription.keys.auth,
      );

      if (res) {
        return new Response(
          JSON.stringify({ success: true, message: "Subscription deleted" }),
          {
            headers: { "Content-Type": "application/json" },
          },
        );
      } else {
        return new Response(
          JSON.stringify({ success: false, message: "Failed to delete" }),
          {
            status: 500,
            headers: { "Content-Type": "application/json" },
          },
        );
      }
    } catch (e) {
      const error = e instanceof Error ? e.message : "Invalid request";
      return new Response(JSON.stringify({ error }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});
