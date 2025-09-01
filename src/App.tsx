import React from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { AnalysisResults } from './components/AnalysisResults';
import { AnalysisHistory } from './components/AnalysisHistory';
import { ChartPreview } from './components/ChartPreview';
import { APIConfiguration } from './components/APIConfiguration';
import { TimeFrameSelector } from './components/TimeFrameSelector';
import { AnalysisSettings } from './components/AnalysisSettings';
import { AnalyzerSelector } from './components/AnalyzerSelector';
import { useChartAnalysis } from './hooks/useChartAnalysis';

function App() {
  const {
    analyses,
    currentAnalysis,
    apiConfigs,
    activeApiConfig,
    selectedTimeframe,
    selectedAnalyzer,
    analysisSettings,
    analyzeChart,
    selectAnalysis,
    deleteAnalysis,
    setApiConfigs,
    setActiveApiConfig,
    setSelectedTimeframe,
    setSelectedAnalyzer,
    setAnalysisSettings
  } = useChartAnalysis();

  const handleFileSelect = async (file: File) => {
    try {
      await analyzeChart(file);
    } catch (error) {
      console.error('Erreur lors de l\'analyse:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
          {/* Colonne principale */}
          <div className="xl:col-span-3 space-y-8">
            {/* Sélection de l'analyseur expert */}
            <AnalyzerSelector
              selectedAnalyzer={selectedAnalyzer}
              onAnalyzerChange={setSelectedAnalyzer}
            />

            {/* Configuration et timeframes */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TimeFrameSelector
                selectedTimeframe={selectedTimeframe}
                onTimeframeChange={setSelectedTimeframe}
              />
              <AnalysisSettings
                includePatterns={analysisSettings.includePatterns}
                includeSignals={analysisSettings.includeSignals}
                includeLevels={analysisSettings.includeLevels}
                onSettingsChange={setAnalysisSettings}
              />
            </div>

            {/* Zone d'upload */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Analyseur de Charts de Trading
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Uploadez un screenshot de votre chart de trading pour obtenir une analyse technique complète 
                avec identification des niveaux clés, figures chartistes et signaux de trading.
              </p>
              <FileUpload 
                onFileSelect={handleFileSelect}
                isProcessing={currentAnalysis?.processing || false}
                uploadedCharts={analyses.length}
              />
            </div>

            {/* Résultats d'analyse */}
            {currentAnalysis && (
              <AnalysisResults analysis={currentAnalysis} />
            )}

            {/* Aperçu du chart */}
            {currentAnalysis && !currentAnalysis.processing && (
              <ChartPreview analysis={currentAnalysis} />
            )}
          </div>

          {/* Sidebar - Configuration et Historique */}
          <div className="xl:col-span-2 space-y-8">
            <APIConfiguration
              configs={apiConfigs}
              activeConfig={activeApiConfig}
              onConfigsChange={setApiConfigs}
              onActiveConfigChange={setActiveApiConfig}
            />
            
            <AnalysisHistory
              analyses={analyses}
              currentAnalysis={currentAnalysis}
              onSelectAnalysis={selectAnalysis}
              onDeleteAnalysis={deleteAnalysis}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;