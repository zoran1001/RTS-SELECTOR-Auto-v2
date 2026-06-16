import { ipcMain, dialog, shell, BrowserWindow } from 'electron';
import { ConfigService } from '../services/configService';

const APP_VERSION = '0.1';

export function registerConfigIpc(configService: ConfigService): void {
  ipcMain.handle('config:get', () => {
    return configService.getConfig();
  });

  ipcMain.handle('config:save', (_event, config) => {
    configService.saveConfig(config);
    return { success: true };
  });

  ipcMain.handle('app:version', () => {
    return { version: APP_VERSION };
  });

  ipcMain.handle('dialog:selectFolder', async () => {
    const window = BrowserWindow.getFocusedWindow();
    if (!window) return null;
    const result = await dialog.showOpenDialog(window, {
      properties: ['openDirectory'],
    });
    return result.canceled ? null : result.filePaths[0];
  });

  ipcMain.handle('dialog:selectFile', async (_event, filters) => {
    const window = BrowserWindow.getFocusedWindow();
    if (!window) return null;
    const result = await dialog.showOpenDialog(window, {
      properties: ['openFile'],
      filters: filters || [],
    });
    return result.canceled ? null : result.filePaths[0];
  });

  ipcMain.handle('shell:openFolder', async (_event, folderPath: string) => {
    return shell.openPath(folderPath);
  });
}
