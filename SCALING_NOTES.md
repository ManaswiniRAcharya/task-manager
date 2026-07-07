# Production Scaling Notes

## Folder Scalability
Current structure separates `controllers/`, `routes/`, `models/`, `middleware/` — new entities (e.g., "Projects", "Comments") drop in as a new model + controller + route file without touching existing code. For a larger app, this could evolve into a feature-based structure (`features/tasks/`, `features/auth/`) instead of a type-based one.

## Deployment
- **Frontend:** build with `npm run build` (Vite outputs static files to `dist/`), deploy to a static host (Vercel, Netlify, or S3 + CloudFront).
- **Backend:** deploy to Render, Railway, or a containerized service (Docker + ECS/Fly.io). Use a process manager (PM2) if deploying to a raw VM.

## Environment Variables
Never commit `.env`. In production, set variables through the hosting platform's secret manager (Render/Railway dashboard, AWS Secrets Manager, etc.), not in code or `.env.example`.

## Reverse Proxy
Put Nginx (or the platform's built-in proxy) in front of the Express app to handle TLS termination, gzip compression, and static asset caching, and to route `/api/*` to the backend while serving the frontend build separately.

## HTTPS
Enforce HTTPS at the reverse proxy/load-balancer level (most PaaS providers do this automatically). Set `secure: true` on any cookies if the JWT storage strategy is later moved from `localStorage` to httpOnly cookies (see tradeoff below).

## Database Scaling
- Add indexes on `Task.user` (already implicit via ownership queries) and on `Task.status` if filtering becomes a bottleneck at scale.
- MongoDB Atlas supports vertical scaling (bigger cluster tier) and horizontal scaling (sharding) if the dataset grows well beyond a single app's needs.

## Caching
Not implemented here (out of scope for this assignment), but a production version could add Redis for session/token blacklisting or to cache frequently-read profile data.

## Known Tradeoff: JWT Storage
Token is stored in `localStorage` for simplicity, which is vulnerable to XSS (a malicious script could read it). A hardened production version would store the JWT in an httpOnly, secure cookie instead, paired with CSRF protection, so client-side JS can never read the token directly.

## Future Improvements
- Refresh tokens (explicitly excluded from this assignment's scope)
- Rate limiting on `/auth/login` to slow brute-force attempts
- Centralized logging/monitoring (e.g., Sentry, Datadog) in place of `morgan` dev logging
- Automated tests (unit for controllers, integration for API routes)