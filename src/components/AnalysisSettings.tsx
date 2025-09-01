import React from 'react';
import { Settings, Target, TrendingUp, BarChart3 } from 'lucide-react';

interface AnalysisSettingsProps {
  includePatterns: boolean;
  includeSignals: boolean;
  includeLevels: boolean;
  onSettingsChange: (settings: {
    includePatterns: boolean;
    includeSignals: boolean;
    includeLevels: boolean;
  }) => void;
}

export const AnalysisSettings: React.FC<AnalysisSettingsProps> = ({
  includePatterns,
  includeSignals,
  includeLevels,
  onSettingsChange
}) => {
  const handleToggle = (setting: string) => {
    const newSettings = {
      includePatterns,
      includeSignals,
      includeLevels,
      [setting]: setting === 'includePatterns' ? !includePatterns :
                 setting === 'includeSignals' ? !includeSignals :
                 !includeLevels
    };
    onSettingsChange(newSettings);
  };

  const settings = [
    {
      key: 'includeLevels',
      label: 'Niveaux Support/Résistance',
      description: 'Détection des niveaux techniques clés',
      icon: Target,
      enabled: includeLevels
    },
    {
      key: 'includePatterns',
      label: 'Figures Chartistes',
      description: 'Identification des patterns techniques',
      icon: BarChart3,
      enabled: includePatterns
    },
    {
      key: 'includeSignals',
      label: 'Signaux de Trading',
      description: 'Points d\'entrée et sortie recommandés',
      icon: TrendingUp,
      enabled: includeSignals
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
        <Settings className="w-5 h-5 mr-2" />
        Paramètres d'Analyse
      </h3>
      
      <div className="space-y-4">
        {settings.map((setting) => {
          const IconComponent = setting.icon;
          return (
            <div
              key={setting.key}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <IconComponent className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {setting.label}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {setting.description}
                  </p>
                </div>
              </div>
              
              <button
                onClick={() => handleToggle(setting.key)}
                className={`
                  w-12 h-6 rounded-full transition-colors duration-200 relative
                  ${setting.enabled ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'}
                `}
              >
                <div className={`
                  w-4 h-4 bg-white rounded-full absolute top-1 transition-transform duration-200
                  ${setting.enabled ? 'translate-x-7' : 'translate-x-1'}
                `}></div>
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
        <p className="text-sm text-blue-700 dark:text-blue-300">
          <strong>Conseil:</strong> Activez tous les paramètres pour une analyse complète, 
          ou désactivez certains éléments pour des analyses plus rapides.
        </p>
      </div>
    </div>
  );
};