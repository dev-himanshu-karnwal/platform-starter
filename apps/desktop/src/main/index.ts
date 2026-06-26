import { app, BrowserWindow } from 'electron';
import { registerIpcHandlers } from './ipc.js';
import { createMainWindow, focusMainWindow, isMac } from './window.js';

const windows: BrowserWindow[] = [];

function createWindow(): void {
  const window = createMainWindow();
  windows.push(window);

  window.on('closed', () => {
    const index = windows.indexOf(window);
    if (index >= 0) windows.splice(index, 1);
  });
}

void app.whenReady().then(() => {
  registerIpcHandlers();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
      return;
    }
    focusMainWindow(windows);
  });
});

app.on('window-all-closed', () => {
  if (!isMac()) {
    app.quit();
  }
});
