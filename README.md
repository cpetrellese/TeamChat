# TeamChat

Real-time team chat for **iOS**, **Android**, **Windows**, and the web.

Built with [Convex](https://convex.dev) (reactive backend) and React + Vite (UI), wrapped with:

- **Capacitor** → native iOS & Android shells
- **Electron** → Windows desktop app (NSIS installer)

## Getting started (web)

```bash
npm install
npm run dev
```

`npm run dev` starts the Convex backend and Vite frontend together. Open http://localhost:5173, pick a display name, and start chatting.

On first run the Convex dev server generates `.env.local` (with `VITE_CONVEX_URL`).

## Platforms

| Platform | How to run / build |
| --- | --- |
| Web | `npm run dev` / `npm run build:web` |
| iOS | `npm run build:ios` then `npm run cap:open:ios` (requires macOS + Xcode) |
| Android | `npm run build:android` then `npm run cap:open:android` (requires Android Studio) |
| Windows | `npm run build:windows` → installer in `release/` |
| Desktop (dev) | `npm run dev` in one terminal, then `npm run dev:desktop` |

### iOS / Android (Capacitor)

1. Point the app at a reachable Convex deployment (`VITE_CONVEX_URL` in `.env.local`).
2. Build the web assets and sync native projects:

   ```bash
   npm run build:ios      # or build:android / build:mobile
   ```

3. Open the native IDE and run on a simulator/device:

   ```bash
   npm run cap:open:ios
   npm run cap:open:android
   ```

Native project folders (`ios/`, `android/`) are created by Capacitor on first sync. Rebuild and `npx cap sync` after UI changes.

### Windows (Electron)

```bash
npm run build:windows
```

Produces `release/TeamChat-Setup-<version>.exe` (NSIS). Building the installer on Linux/macOS needs Wine; on those hosts you can package an unpacked app instead:

```bash
npm run build:windows:dir
```

For local desktop development against the Vite server:

```bash
npm run dev:desktop
```

(Requires the Vite frontend already running, or use it alongside `npm run dev`.)

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Backend + web frontend |
| `npm run dev:desktop` | Vite + Electron window |
| `npm run build` | Typecheck + Vite production build |
| `npm run build:mobile` | Web build + Capacitor sync (iOS & Android) |
| `npm run build:ios` | Web build + sync iOS |
| `npm run build:android` | Web build + sync Android |
| `npm run build:windows` | Web build + Windows NSIS installer |
| `npm run build:windows:dir` | Web build + unpacked Windows app (no Wine) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |

See `AGENTS.md` for environment caveats.
