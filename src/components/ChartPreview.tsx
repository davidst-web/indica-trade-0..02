import React from 'react';
import { ChartAnalysis } from '../types/analysis';
import { Download, ExternalLink } from 'lucide-react';

interface ChartPreviewProps {
  analysis: ChartAnalysis;
}

export const ChartPreview: React.FC<ChartPreviewProps> = ({ analysis }) => {
  const downloadAnalysis = () => {
    const data = {
      symbol: analysis.symbol,
      timeframe: analysis.timeframe,
      timestamp: analysis.timestamp,
      trend: analysis.trend,
      currentPrice: analysis.currentPrice,
      levels: analysis.levels,
      patterns: analysis.patterns,
      signals: analysis.signals,
      summary: analysis.summary
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analyse-${analysis.symbol || 'chart'}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          Chart Original
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={downloadAnalysis}
            className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <Download className="w-4 h-4" />
            <span className="text-sm">Exporter</span>
          </button>
          <button
            onClick={() => window.open(analysis.imageUrl, '_blank')}
            className="flex items-center space-x-2 px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
          >
            <ExternalLink className="w-4 h-4" />
            <span className="text-sm">Agrandir</span>
          </button>
        </div>
      </div>
      
      <div className="relative">
        <img
          src={analysis.imageUrl}
          alt={analysis.filename}
          className="w-full h-auto rounded-lg shadow-md"
        />
        <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
          {analysis.filename}
        </div>
      </div>
    </div>
  );
};