# TeamChat

A real-time team chat app built with [Convex](https://convex.dev) (backend) and React + Vite (frontend).

TeamChat runs everywhere from a single React/Vite codebase:

- **Web** — the Vite dev server / production build.
- **Windows / macOS / Linux desktop** — [Electron](https://www.electronjs.org/) (packaged with `electron-builder`).
- **iOS & Android** — [Capacitor](https://capacitorjs.com/) wraps the web build in a native shell.

The UI is fully responsive: on narrow (phone) widths the channel list collapses into a
hamburger-toggled drawer, and iOS safe-area insets are respected.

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
| `npm run build` | Production web build (`dist/`) |
| `npm run desktop` | Build the web app and launch it in Electron |
| `npm run desktop:dev` | Launch Electron against the running Vite dev server (HMR) |
| `npm run desktop:build:win` | Package a Windows installer (NSIS) into `release/` |
| `npm run desktop:build:mac` | Package a macOS `.dmg` |
| `npm run desktop:build:linux` | Package a Linux `AppImage` |
| `npm run mobile:add:android` | Generate the native Android project |
| `npm run mobile:add:ios` | Generate the native iOS project |
| `npm run mobile:sync` | Rebuild the web app and copy it into the native projects |
| `npm run mobile:open:android` | Sync and open the project in Android Studio |
| `npm run mobile:open:ios` | Sync and open the project in Xcode |

## Platform targets

### Windows (and macOS / Linux) desktop — Electron

```bash
npm run desktop          # build + run locally
npm run desktop:build:win  # produce a Windows installer in release/
```

The Electron entry point is `electron/main.cjs`; packaging is configured under the `build` key in
`package.json`. Building a Windows installer is best run on Windows (or via a Windows CI runner).

### iOS & Android — Capacitor

```bash
npm run mobile:add:android   # once, to scaffold android/
npm run mobile:add:ios       # once, to scaffold ios/  (requires macOS for the build)
npm run mobile:open:android  # sync + open in Android Studio
npm run mobile:open:ios      # sync + open in Xcode (macOS only)
```

Capacitor config lives in `capacitor.config.ts`. The generated `android/` and `ios/` folders are
gitignored — regenerate them with the `mobile:add:*` scripts. Building/running iOS requires macOS with
Xcode + CocoaPods; Android requires the Android SDK / Android Studio.

> **Convex URL note:** the frontend reads `VITE_CONVEX_URL` at build time and bakes it into the bundle.
> For packaged desktop/mobile builds that ship to real devices, build against a deployed Convex URL
> (`npx convex deploy`) rather than the local `http://127.0.0.1:3210` dev deployment.

See `AGENTS.md` for environment caveats.
