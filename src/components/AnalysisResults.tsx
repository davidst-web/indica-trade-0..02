import React from 'react';
import { ChartAnalysis } from '../types/analysis';
import { TrendingUp, TrendingDown, ArrowRight, Target, Shield, DollarSign } from 'lucide-react';

interface AnalysisResultsProps {
  analysis: ChartAnalysis;
}

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({ analysis }) => {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'bullish':
        return <TrendingUp className="w-5 h-5 text-green-500" />;
      case 'bearish':
        return <TrendingDown className="w-5 h-5 text-red-500" />;
      default:
        return <ArrowRight className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case 'strong':
        return 'text-green-500';
      case 'medium':
        return 'text-yellow-500';
      case 'weak':
        return 'text-orange-500';
      default:
        return 'text-gray-500';
    }
  };

  const getSignalColor = (type: string) => {
    return type === 'buy' ? 'text-green-500' : 'text-red-500';
  };

  if (analysis.processing) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-center space-x-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <span className="text-lg font-medium text-gray-900 dark:text-white">
            Analyse en cours...
          </span>
        </div>
        <p className="text-center text-gray-600 dark:text-gray-400 mt-2">
          Notre IA analyse votre chart et identifie les opportunités de trading
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* En-tête de l'analyse */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Analyse Technique
          </h2>
          <div className="flex items-center space-x-2">
            {getTrendIcon(analysis.trend)}
            <span className="font-medium text-gray-900 dark:text-white capitalize">
              {analysis.trend}
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Symbole</p>
            <p className="font-medium text-gray-900 dark:text-white">{analysis.symbol || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Timeframe</p>
            <p className="font-medium text-gray-900 dark:text-white">{analysis.timeframe || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Prix actuel</p>
            <p className="font-medium text-gray-900 dark:text-white">
              {analysis.currentPrice?.toFixed(4) || 'N/A'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Analysé le</p>
            <p className="font-medium text-gray-900 dark:text-white">
              {analysis.timestamp.toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <p className="text-gray-700 dark:text-gray-300">{analysis.summary}</p>
        </div>
      </div>

      {/* Niveaux techniques */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
          <Target className="w-5 h-5 mr-2" />
          Niveaux Clés Détectés
        </h3>
        <div className="space-y-3">
          {analysis.levels.map((level) => (
            <div key={level.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  level.type === 'resistance' ? 'bg-red-500' : 'bg-green-500'
                }`}></div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white capitalize">
                    {level.type}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {level.touches} touches
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900 dark:text-white">
                  {level.price.toFixed(4)}
                </p>
                <p className={`text-sm ${getStrengthColor(level.strength)} capitalize`}>
                  {level.strength}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Figures chartistes */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Figures Chartistes Identifiées
        </h3>
        <div className="space-y-3">
          {analysis.patterns.map((pattern) => (
            <div key={pattern.id} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900 dark:text-white capitalize">
                  {pattern.type.replace('_', ' ')}
                </h4>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500 dark:text-gray-400">Confiance:</span>
                  <span className="font-medium text-blue-600 dark:text-blue-400">
                    {(pattern.confidence * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{pattern.description}</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                Timeframe: {pattern.timeframe}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Signaux de trading */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
          <DollarSign className="w-5 h-5 mr-2" />
          Signaux de Trading
        </h3>
        <div className="space-y-4">
          {analysis.signals.map((signal) => (
            <div key={signal.id} className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    signal.type === 'buy' 
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                      : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                  }`}>
                    {signal.type.toUpperCase()}
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Confiance: {(signal.confidence * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Risk/Reward</p>
                  <p className="font-bold text-blue-600 dark:text-blue-400">
                    1:{signal.riskReward.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-3">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Entrée</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {signal.entry.toFixed(4)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                    <Shield className="w-3 h-3 mr-1" />
                    Stop Loss
                  </p>
                  <p className="font-medium text-red-600 dark:text-red-400">
                    {signal.stopLoss.toFixed(4)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                    <Target className="w-3 h-3 mr-1" />
                    Take Profit
                  </p>
                  <p className="font-medium text-green-600 dark:text-green-400">
                    {signal.takeProfit.toFixed(4)}
                  </p>
                </div>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  <strong>Raisonnement:</strong> {signal.reasoning}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};