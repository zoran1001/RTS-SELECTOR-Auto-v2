import React, { useState } from 'react';
import SettingsPage from './pages/SettingsPage';
import ProductListPage from './pages/ProductListPage';

type Page = 'settings' | 'products';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('settings');

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 bg-gray-800 border-b border-gray-700 select-none">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-semibold text-white">RTS Selector Auto</h1>
          <span className="text-xs bg-gray-700 px-2 py-0.5 rounded text-gray-400 font-mono">
            v0.1
          </span>
        </div>
        <nav className="flex gap-2">
          <button
            onClick={() => setCurrentPage('settings')}
            className={`px-4 py-1.5 rounded text-sm transition-colors ${
              currentPage === 'settings'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Settings
          </button>
          <button
            onClick={() => setCurrentPage('products')}
            className={`px-4 py-1.5 rounded text-sm transition-colors ${
              currentPage === 'products'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Product List
          </button>
        </nav>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        {currentPage === 'settings' && <SettingsPage />}
        {currentPage === 'products' && <ProductListPage />}
      </main>

      {/* Footer */}
      <footer className="px-6 py-2 bg-gray-800 border-t border-gray-700 text-xs text-gray-500 text-center select-none">
        RTS Selector Auto v0.1 — Desktop Automation Tool
      </footer>
    </div>
  );
};

export default App;
