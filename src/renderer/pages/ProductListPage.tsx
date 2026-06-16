import React from 'react';

const ProductListPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-xl font-semibold mb-4">Product List</h2>

      {/* Action Bar */}
      <div className="flex gap-2 mb-6">
        <button
          disabled
          className="px-4 py-2 bg-blue-600/50 text-gray-400 text-sm rounded cursor-not-allowed"
        >
          Load Sheet
        </button>
        <button
          disabled
          className="px-4 py-2 bg-blue-600/50 text-gray-400 text-sm rounded cursor-not-allowed"
        >
          Scan Images
        </button>
        <button
          disabled
          className="px-4 py-2 bg-green-600/50 text-gray-400 text-sm rounded cursor-not-allowed"
        >
          Process Ready
        </button>
      </div>

      {/* Empty State */}
      <div className="p-12 bg-gray-800/80 rounded-lg border border-gray-700/80 text-center">
        <svg
          className="w-12 h-12 text-gray-600 mx-auto mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <p className="text-gray-400 text-sm mb-1">
          No product data loaded yet
        </p>
        <p className="text-gray-500 text-xs">
          Configure Google Sheets in Settings, then come back here to load and
          process products.
        </p>
      </div>

      {/* Help Text */}
      <div className="mt-8 p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Workflow
        </h3>
        <ol className="text-xs text-gray-400 space-y-1 list-decimal list-inside">
          <li>Go to <span className="text-blue-400">Settings</span> and configure Google Sheet &amp; Drive</li>
          <li>Click <span className="text-blue-400">Load Sheet</span> to fetch product data</li>
          <li>Click <span className="text-blue-400">Scan Images</span> to search Drive for product images</li>
          <li>Review matches, then click <span className="text-green-400">Process Ready</span></li>
          <li>Output images are saved to your configured output folder</li>
        </ol>
      </div>
    </div>
  );
};

export default ProductListPage;
