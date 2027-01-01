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
npm start
```

Both `npm start` and `npm run dev` start the same dashboard on port 3001.
Run one at a time. Press Ctrl+C in the running terminal before restarting.

Open [the dashboard](http://localhost:3001), enter an authorized admin email and
choose **Send code**. Enter the six-digit code in the same browser. Clerk handles
delivery and verification. The API checks the session, sign-in method, account ID
and verified email before granting access. All other accounts are denied,
including accounts previously assigned a staff role.

## Server configuration

Enable email codes as a first factor in Clerk. Reserve the two passwordless
email identities in the appropriate Clerk instance. Set `ADMIN_ACCOUNTS` on
the API server to a JSON object mapping exactly two Clerk user IDs to their
respective emails. Each account needs a single primary email. Keep this mapping
out of Vite and source control. Use the production instance's own IDs and keys
when going live. Set `ADMIN_ORIGIN` to `https://truetips.co.ke` and configure the
same domain in Clerk. Local development uses the development instance.

## Connect a hosted API

Copy `.env.example` to `.env.local` for development overrides. Set the following
public build variables in the hosting project for production.

- `VITE_ADMIN_API_URL` is the HTTPS origin of the Odds Arena backend, without `/api`.
  Set this on Vercel. A blank value requires a same-origin API reverse proxy.
- `VITE_PUBLIC_SITE_URL` is the optional target of **View live site**.
  The link is hidden in production if omitted.

Vite embeds these values in browser assets. Keep private keys, database URLs and
provider credentials on the backend. The API includes `ADMIN_ORIGIN` in its allowed origins.

## Build and verify

```sh
npm run build
npm run preview
```

Stop the development server first. Preview uses the same local port and proxy.
The production output is `dist/`. Vercel uses the included SPA rewrite for direct
visits and refreshes on routes such as `/predictions` and `/payments`.
On another host, serve `index.html` for client routes and keep API traffic separate.
