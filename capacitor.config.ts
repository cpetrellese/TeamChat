import type { CapacitorConfig } from "@capacitor/cli";

// Capacitor wraps the Vite/React build (webDir: "dist") in a native shell
// for the iOS and Android targets. Run `npm run mobile:add:android` /
// `npm run mobile:add:ios` to generate the native projects, then
// `npm run mobile:sync` after each web build.
const config: CapacitorConfig = {
  appId: "com.teamchat.app",
  appName: "TeamChat",
  webDir: "dist",
  backgroundColor: "#1e1f2b",
};

export default config;
