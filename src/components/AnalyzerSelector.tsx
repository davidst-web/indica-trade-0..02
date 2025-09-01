import React from 'react';
import { Zap, Clock, BarChart3 } from 'lucide-react';
import { AnalyzerType } from '../types/analysis';

interface AnalyzerSelectorProps {
  selectedAnalyzer: AnalyzerType;
  onAnalyzerChange: (analyzer: AnalyzerType) => void;
}

const analyzers = [
  {
    type: 'scalping' as AnalyzerType,
    name: 'Expert Scalping',
    description: 'Méthodologie 15M: Setup, niveaux clés, zones de réaction',
    icon: Zap,
    features: [
      'Analyse tendance 15M',
      'Swings hauts/bas récents',
      'Zones testées multiples fois',
      'Attente approche niveau'
    ],
    timeframes: ['15m'],
    color: 'from-red-500 to-orange-500'
  },
  {
    type: 'daytrading' as AnalyzerType,
    name: 'Expert Day Trading',
    description: 'Optimisé pour les trades journaliers (15min-4h)',
    icon: Clock,
    features: [
      'Tendances journalières',
      'Breakouts majeurs',
      'Sessions de trading',
      'Volatilité optimale'
    ],
    timeframes: ['15m', '30m', '1h', '4h'],
    color: 'from-blue-500 to-purple-500'
  },
  {
    type: 'general' as AnalyzerType,
    name: 'Analyseur Général',
    description: 'Analyse complète multi-timeframes',
    icon: BarChart3,
    features: [
      'Analyse multi-timeframe',
      'Tous types de patterns',
      'Signaux polyvalents',
      'Vue d\'ensemble'
    ],
    timeframes: ['1m', '5m', '15m', '30m', '1h', '4h', '1d'],
    color: 'from-green-500 to-teal-500'
  }
];

export const AnalyzerSelector: React.FC<AnalyzerSelectorProps> = ({
  selectedAnalyzer,
  onAnalyzerChange
}) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
        Sélection de l'Analyseur Expert
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {analyzers.map((analyzer) => {
          const IconComponent = analyzer.icon;
          const isSelected = selectedAnalyzer === analyzer.type;
          
          return (
            <div
              key={analyzer.type}
              onClick={() => onAnalyzerChange(analyzer.type)}
              className={`
                relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105
                ${isSelected
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 shadow-lg'
                  : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                }
              `}
            >
              {/* Badge de sélection */}
              {isSelected && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              )}
              
              {/* Icône avec gradient */}
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${analyzer.color} flex items-center justify-center mb-3`}>
                <IconComponent className="w-6 h-6 text-white" />
              </div>
              
              {/* Nom et description */}
              <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                {analyzer.name}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                {analyzer.description}
              </p>
              
              {/* Fonctionnalités */}
              <div className="space-y-1 mb-3">
                {analyzer.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
              
              {/* Timeframes supportés */}
              <div className="border-t border-gray-200 dark:border-gray-600 pt-3">
                <p className="text-xs text-gray-500 dark:text-gray-500 mb-2">
                  Timeframes optimaux:
                </p>
                <div className="flex flex-wrap gap-1">
                  {analyzer.timeframes.map((tf) => (
                    <span
                      key={tf}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full text-gray-600 dark:text-gray-400"
                    >
                      {tf}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Informations sur l'analyseur sélectionné */}
      <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg border border-blue-200 dark:border-blue-700">
        <div className="flex items-center space-x-2 mb-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          <span className="font-medium text-blue-900 dark:text-blue-100">
            Analyseur actif: {analyzers.find(a => a.type === selectedAnalyzer)?.name}
          </span>
        </div>
        <p className="text-sm text-blue-700 dark:text-blue-300">
          {selectedAnalyzer === 'scalping' && 
            'Optimisé pour détecter les micro-opportunités et les mouvements rapides avec une précision maximale.'
          }
          {selectedAnalyzer === 'daytrading' && 
            'Conçu pour identifier les meilleures opportunités de trading journalier avec gestion du risque adaptée.'
          }
          {selectedAnalyzer === 'general' && 
            'Analyse complète adaptée à tous les styles de trading et timeframes.'
          }
        </p>
      </div>
    </div>
  );
};