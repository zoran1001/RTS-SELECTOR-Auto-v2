export interface FieldMapping {
  sku: string;
  productName: string;
  status: string;
}

export interface DriveConfig {
  sourceFolderId: string;
  outputFolderId: string;
}

export interface LocalConfig {
  backgroundImagePath: string;
  outputFolder: string;
  logFolder: string;
}

export type ConflictStrategy = 'overwrite' | 'skip' | 'version';

export interface SelectorConfig {
  canvasWidth: number;
  canvasHeight: number;
  outputFormat: string;
  conflictStrategy: ConflictStrategy;
  processStatus: string;
}

export interface AppConfig {
  googleSheetId: string;
  sheetName: string;
  fieldMapping: FieldMapping;
  drive: DriveConfig;
  local: LocalConfig;
  selector: SelectorConfig;
}

export const DEFAULT_CONFIG: AppConfig = {
  googleSheetId: '',
  sheetName: '',
  fieldMapping: {
    sku: 'SKU',
    productName: 'Product Name',
    status: 'Status',
  },
  drive: {
    sourceFolderId: '',
    outputFolderId: '',
  },
  local: {
    backgroundImagePath: '',
    outputFolder: '',
    logFolder: '',
  },
  selector: {
    canvasWidth: 1080,
    canvasHeight: 1080,
    outputFormat: 'png',
    conflictStrategy: 'overwrite',
    processStatus: 'Ready',
  },
};
