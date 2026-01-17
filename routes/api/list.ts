import { define } from "@/utils.ts";
import { listAll } from "@/utils/db.ts";

export const handler = define.handlers({
  async GET(_ctx) {
    const res = await listAll();
    return new Response(JSON.stringify(res), {
      headers: { "Content-Type": "application/json" },
    });
  },
});
