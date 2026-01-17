import setClipboard from "@/utils/clipboard.ts";

interface CurlProps {
  id: string;
}

export default function Curl({ id }: CurlProps) {
  const baseUrl = typeof globalThis.location !== "undefined"
    ? globalThis.location.origin
    : "https://notifire.deno.dev";

  const curlCmd =
    `curl -X POST ${baseUrl}/api/send -H 'Content-Type: application/json' -d '{"key": "${id}", "msg": "Hello from NotiFire!"}'`;

  const copyToClipboard = async () => {
    await setClipboard(curlCmd);
  };

  return (
    <>
      <div class="bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-4 sm:px-6">
        <div class="max-w-2xl mx-auto text-center">
          <p class="text-sm text-blue-100">Your unique notification key</p>
          <p class="mt-1 text-2xl font-mono font-bold text-white tracking-wider">
            {id}
          </p>
        </div>
      </div>

      <article class="max-w-2xl mx-auto mt-8 px-4 lg:px-0">
        <h2 class="text-2xl font-bold text-gray-900">API Documentation</h2>
        <p class="mt-4 text-gray-600">
          Send an HTTPS POST request to{" "}
          <code class="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-blue-600">
            {baseUrl}/api/send
          </code>{" "}
          with:
        </p>
        <ul class="mt-4 space-y-2 text-gray-600">
          <li class="flex items-start gap-2">
            <span class="text-blue-600 font-bold">key</span>
            <span class="text-gray-400">-</span>
            <span>Your unique key (required)</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-blue-600 font-bold">msg</span>
            <span class="text-gray-400">-</span>
            <span>The notification message (required)</span>
          </li>
        </ul>

        <h3 class="mt-8 text-xl font-bold text-gray-900">Quick Start</h3>
        <div class="mt-4 relative group">
          <pre class="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono">
            <code>{curlCmd}</code>
          </pre>
          <button
            onClick={copyToClipboard}
            class="absolute top-2 right-2 p-2 rounded-md bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
            title="Copy to clipboard"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-5 h-5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184"
              />
            </svg>
          </button>
        </div>
      </article>
    </>
  );
}
