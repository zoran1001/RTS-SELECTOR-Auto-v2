import { app } from 'electron';
import fs from 'fs';
import path from 'path';
import { AppConfig, DEFAULT_CONFIG } from '../../shared/types/config';

const CONFIG_FILE = 'selector-config.json';

export class ConfigService {
  private configPath: string;
  private config: AppConfig;

  constructor() {
    this.configPath = path.join(app.getPath('userData'), CONFIG_FILE);
    this.config = this.loadConfig();
  }

  private loadConfig(): AppConfig {
    try {
      if (fs.existsSync(this.configPath)) {
        const raw = fs.readFileSync(this.configPath, 'utf-8');
        const saved = JSON.parse(raw);
        return this.deepMerge(DEFAULT_CONFIG, saved);
      }
    } catch (err) {
      console.error('[ConfigService] Failed to load config:', err);
    }
    return { ...DEFAULT_CONFIG };
  }

  private deepMerge(defaults: AppConfig, overrides: Partial<AppConfig>): AppConfig {
    return {
      ...defaults,
      ...overrides,
      fieldMapping: { ...defaults.fieldMapping, ...overrides.fieldMapping },
      drive: { ...defaults.drive, ...overrides.drive },
      local: { ...defaults.local, ...overrides.local },
      selector: { ...defaults.selector, ...overrides.selector },
    };
  }

  getConfig(): AppConfig {
    return JSON.parse(JSON.stringify(this.config));
  }

  saveConfig(newConfig: AppConfig): void {
    this.config = this.deepMerge(DEFAULT_CONFIG, newConfig);
    try {
      const dir = path.dirname(this.configPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(this.configPath, JSON.stringify(this.config, null, 2), 'utf-8');
    } catch (err) {
      console.error('[ConfigService] Failed to save config:', err);
      throw err;
    }
  }
}
