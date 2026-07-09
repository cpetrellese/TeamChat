// Electron main process for the TeamChat desktop app (Windows / macOS / Linux).
// The renderer is the same Vite/React build used on the web and mobile targets.
const { app, BrowserWindow, shell } = require("electron");
const path = require("path");

// When VITE_DEV_SERVER_URL is set we load the live Vite dev server for HMR;
// otherwise we load the production build from dist/.
const devServerUrl = process.env.VITE_DEV_SERVER_URL;

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 720,
    minWidth: 480,
    minHeight: 420,
    backgroundColor: "#1e1f2b",
    title: "TeamChat",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (devServerUrl) {
    void win.loadURL(devServerUrl);
  } else {
    void win.loadFile(path.join(__dirname, "..", "dist", "index.html"));
  }

  // Open target=_blank / external links in the user's default browser.
  win.webContents.setWindowOpenHandler(({ url }) => {
    void shell.openExternal(url);
    return { action: "deny" };
  });
}

void app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
