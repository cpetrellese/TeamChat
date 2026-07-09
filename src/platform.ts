import { Capacitor } from "@capacitor/core";

export type AppPlatform = "web" | "ios" | "android" | "windows" | "desktop";

declare global {
  interface Window {
    teamchatDesktop?: {
      platform: string;
      isDesktop: boolean;
    };
  }
}

/** True when running inside a Capacitor native shell (iOS / Android). */
export function isNativeMobile(): boolean {
  return Capacitor.isNativePlatform();
}

/** True when running inside the Electron desktop shell. */
export function isDesktopApp(): boolean {
  return window.teamchatDesktop?.isDesktop === true;
}

/** Coarse platform label for UI / diagnostics. */
export function getAppPlatform(): AppPlatform {
  if (isDesktopApp()) {
    const desktop = window.teamchatDesktop?.platform;
    if (desktop === "win32") return "windows";
    return "desktop";
  }

  const native = Capacitor.getPlatform();
  if (native === "ios") return "ios";
  if (native === "android") return "android";
  return "web";
}
