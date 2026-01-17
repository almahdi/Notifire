import setClipboard from "@/utils/clipboard.ts";

interface Notification {
  body: string;
  timestamp: string;
}

interface NotificationListProps {
  notifications: Notification[];
}

export default function NotificationList({
  notifications,
}: NotificationListProps) {
  return (
    <article class="max-w-2xl mx-auto mt-8 px-4 lg:px-0 pb-8">
      <h2 class="text-xl font-bold text-gray-900 mb-4">
        Recent Notifications
      </h2>
      <div>
        {notifications.length === 0
          ? (
            <div class="relative block w-full rounded-xl border-2 border-dashed border-gray-200 p-12 text-center">
              <img
                src="/logo-slate.svg"
                class="mx-auto h-12 w-12 opacity-50"
                alt=""
              />
              <span class="mt-4 block text-sm font-medium text-gray-500">
                No notifications yet
              </span>
              <span class="mt-1 block text-xs text-gray-400">
                Send a test notification using the curl command above
              </span>
            </div>
          )
          : (
            <ul class="space-y-3">
              {notifications.slice().reverse().map((notification, i) => (
                <li
                  key={`${i}-${notification?.timestamp}`}
                  class="flex items-center justify-between gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 truncate">
                      {notification.body}
                    </p>
                    {notification?.timestamp && (
                      <p class="mt-1 text-xs text-gray-400">
                        {new Date(notification.timestamp).toLocaleString()}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => setClipboard(notification.body)}
                    class="flex-shrink-0 p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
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
                </li>
              ))}
            </ul>
          )}
      </div>
    </article>
  );
}
