# TeamChat

A real-time team chat app built with [Convex](https://convex.dev) (backend) and React + Vite (frontend).

## Getting started

```bash
npm install
npm run dev
```

`npm run dev` starts both the Convex backend (`convex dev` in anonymous local mode, port 3210) and the
Vite frontend (port 5173) in parallel. Open http://localhost:5173, pick a display name, and start chatting.

On first run the Convex dev server generates `.env.local` (with `VITE_CONVEX_URL`) and downloads a local
Convex backend binary.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Run backend + frontend together |
| `npm run dev:backend` | Convex dev server only |
| `npm run dev:frontend` | Vite dev server only |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript type check |
| `npm run build` | Production build |

See `AGENTS.md` for environment caveats.
