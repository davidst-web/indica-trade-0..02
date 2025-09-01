import React from 'react';
import { ChartAnalysis } from '../types/analysis';
import { Clock, Trash2, Image } from 'lucide-react';

interface AnalysisHistoryProps {
  analyses: ChartAnalysis[];
  currentAnalysis: ChartAnalysis | null;
  onSelectAnalysis: (analysis: ChartAnalysis) => void;
  onDeleteAnalysis: (id: string) => void;
}

export const AnalysisHistory: React.FC<AnalysisHistoryProps> = ({
  analyses,
  currentAnalysis,
  onSelectAnalysis,
  onDeleteAnalysis
}) => {
  if (analyses.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
          <Clock className="w-5 h-5 mr-2" />
          Historique
        </h3>
        <div className="text-center py-8">
          <Image className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400">
            Aucune analyse disponible
          </p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
            Uploadez votre premier chart pour commencer
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
        <Clock className="w-5 h-5 mr-2" />
        Historique ({analyses.length})
      </h3>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {analyses.map((analysis) => (
          <div
            key={analysis.id}
            className={`
              p-3 rounded-lg cursor-pointer transition-all duration-200 group
              ${currentAnalysis?.id === analysis.id
                ? 'bg-blue-50 dark:bg-blue-900/30 border-2 border-blue-200 dark:border-blue-700'
                : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border-2 border-transparent'
              }
            `}
            onClick={() => onSelectAnalysis(analysis)}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <img
                    src={analysis.imageUrl}
                    alt={analysis.filename}
                    className="w-8 h-8 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {analysis.symbol || analysis.filename}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {analysis.timestamp.toLocaleString()}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 text-xs">
                  <span className={`capitalize ${
                    analysis.trend === 'bullish' ? 'text-green-600 dark:text-green-400' :
                    analysis.trend === 'bearish' ? 'text-red-600 dark:text-red-400' :
                    'text-gray-600 dark:text-gray-400'
                  }`}>
                    {analysis.trend}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">
                    {analysis.signals.length} signal{analysis.signals.length > 1 ? 's' : ''}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">
                    {analysis.levels.length} niveau{analysis.levels.length > 1 ? 'x' : ''}
                  </span>
                </div>
              </div>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteAnalysis(analysis.id);
                }}
                className="opacity-0 group-hover:opacity-100 ml-2 p-1 text-gray-400 hover:text-red-500 transition-all duration-200"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};