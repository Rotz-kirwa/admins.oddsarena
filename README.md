# admins.oddsarena

The standalone staff dashboard for Odds Arena runs at the root of its own site.
It uses the existing Odds Arena API for authentication, permissions and data.
The public frontend can be offline while staff work.

## Run locally

Use Node.js 22.12 or later in the 22.x line, or Node.js 20.19 or later in the 20.x line.

1. Start the Odds Arena API with Clerk configured. The default development proxy sends
   requests under `/api` to `http://127.0.0.1:8000`.
2. Add `http://localhost:3001` to the API's `CORS_ORIGINS` and restart the API.
   Keep any existing entries. Use the same origin when opening the dashboard.
3. Install dependencies and start the dashboard.

```sh
npm ci
npm run dev
```

Open [the dashboard](http://localhost:3001) and sign in with an existing staff account.
The app loads Clerk settings from `/api/clerk/config` and verifies the account with
`/api/me`. The API enforces permissions for every staff action.

| Role | Available pages |
| --- | --- |
| Editor | Overview, predictions, jackpots, content |
| Admin | All editor pages plus users, payments, packages and system |
| Member | No dashboard access |

## Connect a hosted API

Copy `.env.example` to `.env.local` for development overrides. Set the following
public build variables in the hosting project for production.

- `VITE_ADMIN_API_URL` is the HTTPS origin of the Odds Arena backend, without `/api`.
  Set this on Vercel. A blank value requires a same-origin API reverse proxy.
- `VITE_PUBLIC_SITE_URL` is the optional target of **View live site**.
  The link is hidden in production if omitted.

Vite embeds these values in browser assets. Keep private keys, database URLs and
provider credentials on the backend. Add the exact dashboard origin to the API's
`CORS_ORIGINS` and authorize it in the same Clerk instance before staff sign in.

## Build and verify

```sh
npm run build
npm run preview
```

Stop the development server first. Preview uses the same local port and proxy.
The production output is `dist/`. Vercel uses the included SPA rewrite for direct
visits and refreshes on routes such as `/predictions` and `/payments`.
On another host, serve `index.html` for client routes and keep API traffic separate.
