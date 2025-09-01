import React, { useState } from 'react';
import { Settings, Zap, Key, Globe, Bot, Plus, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import { APIConfig } from '../types/analysis';

interface APIConfigurationProps {
  configs: APIConfig[];
  activeConfig: APIConfig | null;
  onConfigsChange: (configs: APIConfig[]) => void;
  onActiveConfigChange: (config: APIConfig | null) => void;
}

const apiTypes = [
  { value: 'openai', label: 'OpenAI GPT-4V', icon: Bot },
  { value: 'anthropic', label: 'Claude Vision', icon: Bot },
  { value: 'google', label: 'Gemini Vision', icon: Bot },
  { value: 'mcp', label: 'MCP Protocol', icon: Globe },
  { value: 'custom', label: 'API Personnalisée', icon: Zap },
];

export const APIConfiguration: React.FC<APIConfigurationProps> = ({
  configs,
  activeConfig,
  onConfigsChange,
  onActiveConfigChange
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newConfig, setNewConfig] = useState<Partial<APIConfig>>({
    type: 'openai',
    name: '',
    endpoint: '',
    apiKey: '',
    model: '',
    enabled: true
  });

  const handleAddConfig = () => {
    if (!newConfig.name || !newConfig.apiKey) return;

    const config: APIConfig = {
      id: Date.now().toString(),
      name: newConfig.name,
      type: newConfig.type as APIConfig['type'],
      endpoint: newConfig.endpoint,
      apiKey: newConfig.apiKey,
      model: newConfig.model,
      enabled: true
    };

    onConfigsChange([...configs, config]);
    setNewConfig({ type: 'openai', name: '', endpoint: '', apiKey: '', model: '', enabled: true });
    setShowAddForm(false);
  };

  const handleDeleteConfig = (id: string) => {
    const updatedConfigs = configs.filter(c => c.id !== id);
    onConfigsChange(updatedConfigs);
    if (activeConfig?.id === id) {
      onActiveConfigChange(null);
    }
  };

  const handleToggleConfig = (id: string) => {
    const updatedConfigs = configs.map(c => 
      c.id === id ? { ...c, enabled: !c.enabled } : c
    );
    onConfigsChange(updatedConfigs);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
          <Settings className="w-5 h-5 mr-2" />
          Configuration API/MCP
        </h3>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          <Plus className="w-4 h-4" />
          <span className="text-sm">Ajouter</span>
        </button>
      </div>

      {/* Formulaire d'ajout */}
      {showAddForm && (
        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
          <h4 className="font-medium text-gray-900 dark:text-white mb-3">Nouvelle Configuration API</h4>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Type d'API
              </label>
              <select
                value={newConfig.type}
                onChange={(e) => setNewConfig({ ...newConfig, type: e.target.value as APIConfig['type'] })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                {apiTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Nom de la configuration
              </label>
              <input
                type="text"
                value={newConfig.name}
                onChange={(e) => setNewConfig({ ...newConfig, name: e.target.value })}
                placeholder="Ex: OpenAI Production"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Clé API
              </label>
              <input
                type="password"
                value={newConfig.apiKey}
                onChange={(e) => setNewConfig({ ...newConfig, apiKey: e.target.value })}
                placeholder="sk-..."
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>

            {(newConfig.type === 'custom' || newConfig.type === 'mcp') && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Endpoint
                </label>
                <input
                  type="url"
                  value={newConfig.endpoint}
                  onChange={(e) => setNewConfig({ ...newConfig, endpoint: e.target.value })}
                  placeholder="https://api.example.com/v1/analyze"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Modèle (optionnel)
              </label>
              <input
                type="text"
                value={newConfig.model}
                onChange={(e) => setNewConfig({ ...newConfig, model: e.target.value })}
                placeholder="gpt-4-vision-preview"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>

            <div className="flex space-x-2 pt-2">
              <button
                onClick={handleAddConfig}
                disabled={!newConfig.name || !newConfig.apiKey}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                Ajouter
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Liste des configurations */}
      <div className="space-y-3">
        {configs.length === 0 ? (
          <div className="text-center py-8">
            <Key className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500 dark:text-gray-400">
              Aucune configuration API
            </p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
              Ajoutez une API pour activer l'analyse automatique
            </p>
          </div>
        ) : (
          configs.map((config) => {
            const TypeIcon = apiTypes.find(t => t.value === config.type)?.icon || Bot;
            const isActive = activeConfig?.id === config.id;
            
            return (
              <div
                key={config.id}
                className={`
                  p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer
                  ${isActive
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                    : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                  }
                `}
                onClick={() => onActiveConfigChange(isActive ? null : config)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <TypeIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {config.name}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {apiTypes.find(t => t.value === config.type)?.label}
                        {config.model && ` • ${config.model}`}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {isActive && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleConfig(config.id);
                      }}
                      className={`
                        w-10 h-6 rounded-full transition-colors duration-200 relative
                        ${config.enabled ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}
                      `}
                    >
                      <div className={`
                        w-4 h-4 bg-white rounded-full absolute top-1 transition-transform duration-200
                        ${config.enabled ? 'translate-x-5' : 'translate-x-1'}
                      `}></div>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteConfig(config.id);
                      }}
                      className="p-1 text-gray-400 hover:text-red-500 transition-colors duration-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                {config.endpoint && (
                  <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    Endpoint: {config.endpoint}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Statut de connexion */}
      <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <div className="flex items-center space-x-2">
          {activeConfig ? (
            <>
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-sm text-green-700 dark:text-green-400">
                Connecté à {activeConfig.name}
              </span>
            </>
          ) : (
            <>
              <AlertCircle className="w-4 h-4 text-yellow-500" />
              <span className="text-sm text-yellow-700 dark:text-yellow-400">
                Aucune API active - Mode démo
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};