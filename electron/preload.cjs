const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("teamchatDesktop", {
  platform: process.platform,
  isDesktop: true,
});
