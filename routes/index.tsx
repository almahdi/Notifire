import { Head } from "fresh/runtime";
import { define } from "../utils.ts";
import UI from "../islands/UI.tsx";

const PUBLIC_KEY = Deno.env.get("PUBLIC_KEY") ?? "";

export default define.page(function Home() {
  return (
    <>
      <Head>
        <title>NotiFire - Push Notifications Made Simple</title>
        <meta
          name="description"
          content="Send push notifications to your browser with a simple curl command"
        />
        <link
          crossOrigin="use-credentials"
          rel="manifest"
          href="/site.webmanifest"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        {/* Safari Pinned Tab with color attribute */}
        <link
          rel="mask-icon"
          href="/safari-pinned-tab.svg"
          // @ts-ignore: Safari-specific color attribute
          color="#f97316"
        />
        <meta name="msapplication-TileColor" content="#f97316" />
        <meta name="theme-color" content="#ffffff" />
      </Head>
      <UI PUBLIC_KEY={PUBLIC_KEY} />
    </>
  );
});
