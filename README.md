# NotiFire

A simple browser push notification service that lets you send notifications to yourself via HTTP requests.

## Rewrite Notice

This is a complete rewrite of the original NotiFire project, migrated from **Deno Fresh 1.x** to **Deno Fresh 2.x** with the following improvements:

- **Fresh 2.2.0** with Vite-based build system
- **Tailwind CSS 4.x** (replacing Twind)
- **Modern UI** with improved design and animations
- **TypeScript** with Zod validation for API routes
- **PWA support** with service worker caching

The original project was created for the [Deno KV Hackathon](https://deno.com/blog/deno-kv-hackathon).

## About

The idea is to have a system to notify users of events in general. The first use case is to notify a user when a shell command is complete. Since I'm into Data science, I want to be notified when a long running training job is complete.

## How It Works

1. Visit the app and click "Enable Notifications"
2. Accept the browser permission prompt
3. You'll receive a unique 7-character key
4. Use the provided curl command to send notifications from anywhere

## Usage

Send a notification using curl:

```bash
curl -X POST https://your-domain/api/send \
  -H 'Content-Type: application/json' \
  -d '{"key": "YOUR_KEY", "msg": "Your notification message"}'
```

### Use Cases

- Get notified when a long-running script completes
- Monitor CI/CD pipeline completions
- Alert yourself when a server task finishes
- Any scenario where you need a quick push notification

## Development

### Prerequisites

- [Deno](https://deno.land/) 2.x or later

### Setup

1. Clone the repository
2. Generate VAPID keys:
   ```bash
   deno task genkeys
   ```
3. Start the development server:
   ```bash
   deno task dev
   ```
4. Open http://localhost:5173 in your browser

### Environment Variables

The app requires VAPID keys for web push notifications. Generate them with `deno task genkeys`, which creates a `.env` file with:

- `PUBLIC_KEY` - VAPID public key (shared with browser)
- `PRIVATE_KEY` - VAPID private key (server-side only)

## Deployment

Deploy to [Deno Deploy](https://deno.com/deploy):

1. Build the project:
   ```bash
   deno task build
   ```
2. Deploy using the Deno Deploy dashboard or CLI
3. Set `PUBLIC_KEY` and `PRIVATE_KEY` environment variables in your deployment

## Tech Stack

- [Deno](https://deno.land/) - Runtime
- [Fresh 2.x](https://fresh.deno.dev/) - Web framework
- [Deno KV](https://deno.com/kv) - Database
- [Tailwind CSS 4](https://tailwindcss.com/) - Styling
- [Web Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API) - Notifications

## Screenshots

### Initial Screen
![Initial Screen](screenshots/screenshot-initial-screen.png)

### Request for Notification
![Request for Notification](screenshots/screenshot-request-for-notification.png)

### Notification
![Notification](screenshots/screenshot-notification.png)

## License

MIT
