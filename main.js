const { app, BrowserWindow, Menu, shell, dialog } = require('electron');
const path = require('path');

// The 3D map needs WebGL: allow GPUs Chromium blocklists, and fall back to software rendering if there is no GPU
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-unsafe-swiftshader');

function createWindow() {
  const win = new BrowserWindow({
    width: 480,
    height: 900,
    minWidth: 360,
    minHeight: 600,
    backgroundColor: '#0a0508',
    title: 'Cyberware Loadout Builder',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      autoplayPolicy: 'no-user-gesture-required'
    }
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'src', 'index.html'));

  // F12 or Ctrl/Cmd+Shift+I opens DevTools (for reading map errors)
  win.webContents.on('before-input-event', (e, input) => {
    const k = (input.key || '').toLowerCase();
    if (input.type === 'keyDown' && (k === 'f12' || ((input.control || input.meta) && input.shift && k === 'i'))) {
      win.webContents.toggleDevTools();
    }
  });
  // Print page errors/warnings to the terminal when started with `npm start`
  win.webContents.on('console-message', (e, level, message) => {
    if (level >= 2) console.log('[page]', message);
  });

  // Exports (backups etc.): save straight to the Downloads folder and tell the user where
  win.webContents.session.on('will-download', (e, item) => {
    const dest = path.join(app.getPath('downloads'), item.getFilename() || 'cyberware-backup.json');
    item.setSavePath(dest);
    item.once('done', (ev, state) => {
      if (state === 'completed') {
        dialog.showMessageBox(win, { type: 'info', message: 'File saved', detail: dest, buttons: ['OK', 'Show in folder'] })
          .then(r => { if (r.response === 1) shell.showItemInFolder(dest); });
      } else {
        dialog.showErrorBox('Download failed', 'Could not save the file (' + state + ').');
      }
    });
  });

  // Never navigate away or open outside pages inside the app
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file://')) e.preventDefault();
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
