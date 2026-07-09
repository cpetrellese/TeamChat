// Preload runs in an isolated context before the renderer loads.
// No privileged Node APIs are exposed to the web app today; add
// `contextBridge` bindings here if the desktop build ever needs
// native capabilities (notifications, file system, tray, etc.).
