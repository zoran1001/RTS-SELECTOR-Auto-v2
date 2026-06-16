import React, { useState, useEffect } from 'react';

interface AppConfig {
  googleSheetId: string;
  sheetName: string;
  fieldMapping: {
    sku: string;
    productName: string;
    status: string;
  };
  drive: {
    sourceFolderId: string;
    outputFolderId: string;
  };
  local: {
    backgroundImagePath: string;
    outputFolder: string;
    logFolder: string;
  };
  selector: {
    canvasWidth: number;
    canvasHeight: number;
    outputFormat: string;
    conflictStrategy: string;
    processStatus: string;
  };
}

declare global {
  interface Window {
    electronAPI: {
      getConfig: () => Promise<AppConfig>;
      saveConfig: (config: AppConfig) => Promise<{ success: boolean }>;
      selectFolder: () => Promise<string | null>;
      selectFile: (filters?: { name: string; extensions: string[] }[]) => Promise<string | null>;
    };
  }
}

const SettingsPage: React.FC = () => {
  const [config, setConfig] = useState<AppConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    try {
      const cfg = await window.electronAPI.getConfig();
      setConfig(cfg);
    } catch {
      showMessage('Failed to load configuration', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (msg: string, type: 'success' | 'error') => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(''), 4000);
  };

  const updateField = (section: string, field: string, value: string | number) => {
    if (!config) return;
    const newConfig = { ...config };
    if (section === 'fieldMapping') {
      newConfig.fieldMapping = { ...newConfig.fieldMapping, [field]: value };
    } else if (section === 'drive') {
      newConfig.drive = { ...newConfig.drive, [field]: value };
    } else if (section === 'local') {
      newConfig.local = { ...newConfig.local, [field]: value };
    } else if (section === 'selector') {
      newConfig.selector = { ...newConfig.selector, [field]: value };
    } else {
      (newConfig as Record<string, unknown>)[field] = value;
    }
    setConfig(newConfig);
  };

  const handleSave = async () => {
    if (!config) return;
    setSaving(true);
    setMessage('');
    try {
      await window.electronAPI.saveConfig(config);
      showMessage('Configuration saved successfully', 'success');
    } catch {
      showMessage('Failed to save configuration', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSelectFolder = async (field: string) => {
    const result = await window.electronAPI.selectFolder();
    if (result) updateField('local', field, result);
  };

  const handleSelectFile = async (field: string) => {
    const result = await window.electronAPI.selectFile([
      { name: 'Images', extensions: ['png', 'jpg', 'jpeg', 'webp'] },
    ]);
    if (result) updateField('local', field, result);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-400 text-sm">Loading configuration...</p>
        </div>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-red-400">Failed to load configuration.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-xl font-semibold mb-6">Settings</h2>

      {/* Google Sheets Section */}
      <Section title="Google Sheets">
        <TextField
          label="Sheet ID"
          value={config.googleSheetId}
          onChange={(v) => updateField('root', 'googleSheetId', v)}
          placeholder="e.g. 1BxiMVs0XRA5nFMjKvBdBZjgmUUqptlbs74OgvE2upms"
        />
        <TextField
          label="Sheet Name"
          value={config.sheetName}
          onChange={(v) => updateField('root', 'sheetName', v)}
          placeholder="e.g. Sheet1"
        />
        <TextField
          label="SKU Field"
          value={config.fieldMapping.sku}
          onChange={(v) => updateField('fieldMapping', 'sku', v)}
        />
        <TextField
          label="Product Name Field"
          value={config.fieldMapping.productName}
          onChange={(v) => updateField('fieldMapping', 'productName', v)}
        />
        <TextField
          label="Status Field"
          value={config.fieldMapping.status}
          onChange={(v) => updateField('fieldMapping', 'status', v)}
        />
      </Section>

      {/* Google Drive Section */}
      <Section title="Google Drive">
        <TextField
          label="Source Folder ID"
          value={config.drive.sourceFolderId}
          onChange={(v) => updateField('drive', 'sourceFolderId', v)}
          placeholder="Google Drive folder containing product images"
        />
        <TextField
          label="Output Folder ID (optional)"
          value={config.drive.outputFolderId}
          onChange={(v) => updateField('drive', 'outputFolderId', v)}
          placeholder="Optional: Drive folder for uploads"
        />
      </Section>

      {/* Local Paths Section */}
      <Section title="Local Paths">
        <BrowseField
          label="Output Folder"
          value={config.local.outputFolder}
          onChange={(v) => updateField('local', 'outputFolder', v)}
          onBrowse={() => handleSelectFolder('outputFolder')}
          placeholder="Where output images are saved"
        />
        <BrowseField
          label="Background Image"
          value={config.local.backgroundImagePath}
          onChange={(v) => updateField('local', 'backgroundImagePath', v)}
          onBrowse={() => handleSelectFile('backgroundImagePath')}
          placeholder="1080x1080 background image path"
        />
        <BrowseField
          label="Log Folder"
          value={config.local.logFolder}
          onChange={(v) => updateField('local', 'logFolder', v)}
          onBrowse={() => handleSelectFolder('logFolder')}
          placeholder="Where processing logs are saved"
        />
      </Section>

      {/* Selector Config */}
      <Section title="Selector Config">
        <div className="grid grid-cols-2 gap-3">
          <TextField
            label="Canvas Width"
            value={String(config.selector.canvasWidth)}
            onChange={(v) => updateField('selector', 'canvasWidth', Number(v))}
            type="number"
          />
          <TextField
            label="Canvas Height"
            value={String(config.selector.canvasHeight)}
            onChange={(v) => updateField('selector', 'canvasHeight', Number(v))}
            type="number"
          />
        </div>
        <TextField
          label="Process Status"
          value={config.selector.processStatus}
          onChange={(v) => updateField('selector', 'processStatus', v)}
          placeholder="e.g. Ready"
        />
        <div>
          <label className="block text-sm text-gray-400 mb-1">Conflict Strategy</label>
          <select
            value={config.selector.conflictStrategy}
            onChange={(e) => updateField('selector', 'conflictStrategy', e.target.value)}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-gray-200
              focus:outline-none focus:border-blue-500 appearance-none cursor-pointer"
          >
            <option value="overwrite">Overwrite</option>
            <option value="skip">Skip</option>
            <option value="version">Version</option>
          </select>
        </div>
      </Section>

      {/* Save */}
      <div className="flex items-center gap-4 mt-6">
        <button
          onClick={handleSave}
          disabled={saving}
          className={`px-6 py-2.5 rounded text-sm font-medium transition-colors ${
            saving
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800'
          }`}
        >
          {saving ? 'Saving...' : 'Save Configuration'}
        </button>
        {message && (
          <span
            className={`text-sm animate-fade-in ${
              messageType === 'success' ? 'text-green-400' : 'text-red-400'
            }`}
          >
            {message}
          </span>
        )}
      </div>
    </div>
  );
};

/* ---- Section ---- */
const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-5 p-4 bg-gray-800/80 rounded-lg border border-gray-700/80">
    <h3 className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">
      {title}
    </h3>
    <div className="space-y-3">{children}</div>
  </div>
);

/* ---- TextField ---- */
const TextField: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
}> = ({ label, value, onChange, type = 'text', placeholder }) => (
  <div>
    <label className="block text-sm text-gray-400 mb-1">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-gray-200
        placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
    />
  </div>
);

/* ---- BrowseField ---- */
const BrowseField: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBrowse: () => void;
  placeholder?: string;
}> = ({ label, value, onChange, onBrowse, placeholder }) => (
  <div>
    <label className="block text-sm text-gray-400 mb-1">{label}</label>
    <div className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm text-gray-200
          placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
      />
      <button
        onClick={onBrowse}
        className="px-3 py-2 bg-gray-600 text-sm text-gray-300 rounded hover:bg-gray-500
          active:bg-gray-400 transition-colors shrink-0"
      >
        Browse
      </button>
    </div>
  </div>
);

export default SettingsPage;
