import { useState, useCallback } from 'react';
import { ChartAnalysis, TechnicalLevel, ChartPattern, TradingSignal, APIConfig, TimeFrame, AnalysisSettings, AnalyzerType } from '../types/analysis';

// Simulation d'analyse IA pour démo
const simulateAnalysis = (file: File, settings: AnalysisSettings, chartCount: number): Promise<Omit<ChartAnalysis, 'id' | 'timestamp' | 'processing'>> => {
  return new Promise((resolve) => {
    // Temps d'analyse variable selon le timeframe
    const analysisTime = {
      '1m': 1500,
      '5m': 2000,
      '15m': 2500,
      '30m': 3000,
      '1h': 3500,
      '4h': 4000,
      '1d': 4500
    }[settings.timeframe] || 3000;

    setTimeout(() => {
      // Données simulées adaptées au type d'analyseur
      const getAnalyzerSpecificData = () => {
        if (settings.analyzerType === 'scalping') {
          return {
            levels: [
              { id: '1', type: 'resistance' as const, price: 1.0851, strength: 'strong' as const, touches: 4 },
              { id: '2', type: 'support' as const, price: 1.0832, strength: 'strong' as const, touches: 3 },
              { id: '3', type: 'resistance' as const, price: 1.0847, strength: 'medium' as const, touches: 2 },
              { id: '4', type: 'support' as const, price: 1.0838, strength: 'medium' as const, touches: 2 }
            ],
            patterns: [
              { id: '1', type: 'channel' as const, confidence: 0.88, description: 'Range 15M identifié - Swings hauts et bas clairement définis', timeframe: '15M' }
            ],
            signals: [
              { id: '1', type: 'buy' as const, entry: 1.0833, stopLoss: 1.0830, takeProfit: 1.0840, riskReward: 2.33, confidence: 0.85, reasoning: 'Setup 15M: Prix approche support testé 3x. Tendance haussière confirmée. Zone de réaction claire et nette. Attente de confirmation avant entrée.' }
            ]
          };
        } else if (settings.analyzerType === 'daytrading') {
          return {
            levels: [
              { id: '1', type: 'resistance' as const, price: 1.0880, strength: 'strong' as const, touches: 3 },
              { id: '2', type: 'support' as const, price: 1.0720, strength: 'strong' as const, touches: 4 }
            ],
            patterns: [
              { id: '1', type: 'triangle' as const, confidence: 0.85, description: 'Triangle ascendant - Setup day trading', timeframe: '1H' }
            ],
            signals: [
              { id: '1', type: 'buy' as const, entry: 1.0780, stopLoss: 1.0720, takeProfit: 1.0860, riskReward: 1.33, confidence: 0.82, reasoning: 'Breakout triangle avec objectif session haute' }
            ]
          };
        }
        // Analyseur général (données par défaut)
        return { levels: [], patterns: [], signals: [] };
      };

      const analyzerData = getAnalyzerSpecificData();
      const mockLevels: TechnicalLevel[] = settings.includeLevels ? [
        ...analyzerData.levels,
        ...(analyzerData.levels.length === 0 ? [
          { id: '1', type: 'resistance' as const, price: 1.0850, strength: 'strong' as const, touches: 3 },
          { id: '2', type: 'support' as const, price: 1.0720, strength: 'medium' as const, touches: 2 }
        ] : [])
      ] : [];

      const mockPatterns: ChartPattern[] = settings.includePatterns ? [
        ...analyzerData.patterns,
        ...(analyzerData.patterns.length === 0 ? [
          { id: '1', type: 'triangle' as const, confidence: 0.85, description: 'Triangle ascendant en formation', timeframe: '4H' }
        ] : [])
      ] : [];

      const mockSignals: TradingSignal[] = settings.includeSignals ? [
        ...analyzerData.signals,
        ...(analyzerData.signals.length === 0 ? [
          { id: '1', type: 'buy' as const, entry: 1.0780, stopLoss: 1.0720, takeProfit: 1.0840, riskReward: 1.67, confidence: 0.78, reasoning: 'Breakout du triangle ascendant avec volume confirmé' }
        ] : [])
      ] : [];

      const analyzerName = settings.analyzerType === 'scalping' ? 'Expert Scalping' :
                          settings.analyzerType === 'daytrading' ? 'Expert Day Trading' :
                          'Analyseur Général';

      resolve({
        filename: file.name,
        imageUrl: URL.createObjectURL(file),
        symbol: 'EUR/USD',
        timeframe: settings.timeframe.toUpperCase(),
        currentPrice: 1.0785,
        trend: 'bullish',
        levels: mockLevels,
        patterns: mockPatterns,
        signals: mockSignals,
        summary: `Analyse ${settings.timeframe} par ${analyzerName} (${chartCount} charts analysés) : Chart en configuration haussière${
          settings.apiConfig ? ` (analysé via ${settings.apiConfig.name})` : ' (mode démo)'
        }. ${mockSignals.length > 0 ? 'Signal d\'achat potentiel détecté.' : ''}`
      });
    }, analysisTime);
  });
};

export const useChartAnalysis = () => {
  const [analyses, setAnalyses] = useState<ChartAnalysis[]>([]);
  const [currentAnalysis, setCurrentAnalysis] = useState<ChartAnalysis | null>(null);
  const [apiConfigs, setApiConfigs] = useState<APIConfig[]>([]);
  const [activeApiConfig, setActiveApiConfig] = useState<APIConfig | null>(null);
  const [selectedTimeframe, setSelectedTimeframe] = useState<TimeFrame>('4h');
  const [selectedAnalyzer, setSelectedAnalyzer] = useState<AnalyzerType>('general');
  const [analysisSettings, setAnalysisSettings] = useState({
    includePatterns: true,
    includeSignals: true,
    includeLevels: true
  });

  const analyzeChart = useCallback(async (file: File) => {
    const analysisId = Date.now().toString();
    
    const settings: AnalysisSettings = {
      timeframe: selectedTimeframe,
      analyzerType: selectedAnalyzer,
      apiConfig: activeApiConfig,
      ...analysisSettings
    };
    
    // Créer une analyse en cours de traitement
    const processingAnalysis: ChartAnalysis = {
      id: analysisId,
      timestamp: new Date(),
      filename: file.name,
      imageUrl: URL.createObjectURL(file),
      trend: 'sideways',
      levels: [],
      patterns: [],
      signals: [],
      summary: '',
      processing: true
    };

    setCurrentAnalysis(processingAnalysis);
    setAnalyses(prev => [processingAnalysis, ...prev]);

    try {
      // Simuler l'analyse
      const result = await simulateAnalysis(file, settings, analyses.length + 1);
      
      const completedAnalysis: ChartAnalysis = {
        ...processingAnalysis,
        ...result,
        processing: false
      };

      setCurrentAnalysis(completedAnalysis);
      setAnalyses(prev => prev.map(a => a.id === analysisId ? completedAnalysis : a));
      
      return completedAnalysis;
    } catch (error) {
      console.error('Erreur lors de l\'analyse:', error);
      throw error;
    }
  }, [selectedTimeframe, selectedAnalyzer, activeApiConfig, analysisSettings, analyses.length]);

  const selectAnalysis = useCallback((analysis: ChartAnalysis) => {
    setCurrentAnalysis(analysis);
  }, []);

  const deleteAnalysis = useCallback((id: string) => {
    setAnalyses(prev => prev.filter(a => a.id !== id));
    setCurrentAnalysis(prev => prev?.id === id ? null : prev);
  }, []);

  return {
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
  };
};