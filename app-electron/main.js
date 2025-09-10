const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'), // We'll create a dummy preload for now
      contextIsolation: true,
    },
  });

  // Load the app.
  // In dev, we load from the React dev server.
  // In production, we would load the built index.html file.
  const startUrl = process.env.ELECTRON_START_URL || 'http://localhost:3000';
  mainWindow.loadURL(startUrl);

  // Open the DevTools.
  mainWindow.webContents.openDevTools();
}

// This is a dummy preload script. In a real Electron app, you'd use this
// to securely expose Node.js APIs to the renderer process.
const fs = require('fs');
const preloadContent = 'const { contextBridge } = require("electron");';
fs.writeFileSync(path.join(__dirname, 'preload.js'), preloadContent);


app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
