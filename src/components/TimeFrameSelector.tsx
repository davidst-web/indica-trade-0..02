import React from 'react';
import { Clock } from 'lucide-react';
import { TimeFrame } from '../types/analysis';

interface TimeFrameSelectorProps {
  selectedTimeframe: TimeFrame;
  onTimeframeChange: (timeframe: TimeFrame) => void;
}

const timeframes: { value: TimeFrame; label: string; color: string }[] = [
  { value: '1m', label: '1min', color: 'bg-red-500' },
  { value: '5m', label: '5min', color: 'bg-orange-500' },
  { value: '15m', label: '15min', color: 'bg-yellow-500' },
  { value: '30m', label: '30min', color: 'bg-green-500' },
  { value: '1h', label: '1h', color: 'bg-blue-500' },
  { value: '4h', label: '4h', color: 'bg-indigo-500' },
  { value: '1d', label: 'Daily', color: 'bg-purple-500' },
];

export const TimeFrameSelector: React.FC<TimeFrameSelectorProps> = ({
  selectedTimeframe,
  onTimeframeChange
}) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
        <Clock className="w-5 h-5 mr-2" />
        Timeframe d'Analyse
      </h3>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {timeframes.map((tf) => (
          <button
            key={tf.value}
            onClick={() => onTimeframeChange(tf.value)}
            className={`
              relative p-3 rounded-lg border-2 transition-all duration-200 text-center
              ${selectedTimeframe === tf.value
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
              }
            `}
          >
            <div className={`w-3 h-3 rounded-full ${tf.color} mx-auto mb-1`}></div>
            <span className={`text-sm font-medium ${
              selectedTimeframe === tf.value
                ? 'text-blue-700 dark:text-blue-300'
                : 'text-gray-700 dark:text-gray-300'
            }`}>
              {tf.label}
            </span>
          </button>
        ))}
      </div>
      
      <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          <strong>Timeframe sélectionné:</strong> {timeframes.find(tf => tf.value === selectedTimeframe)?.label}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
          L'analyse sera adaptée à cette période de temps
        </p>
      </div>
    </div>
  );
};