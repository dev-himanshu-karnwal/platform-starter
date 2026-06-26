import { ipcMain, app } from 'electron';
import { IPC_CHANNELS } from '../shared/ipc.js';

export function registerIpcHandlers(): void {
  ipcMain.handle(IPC_CHANNELS.APP_GET_VERSION, () => app.getVersion());
}
