export interface TechnicalLevel {
  id: string;
  type: 'support' | 'resistance';
  price: number;
  strength: 'weak' | 'medium' | 'strong';
  touches: number;
}

export interface ChartPattern {
  id: string;
  type: 'triangle' | 'channel' | 'head_shoulders' | 'double_top' | 'double_bottom' | 'wedge';
  confidence: number;
  description: string;
  timeframe: string;
}

export interface TradingSignal {
  id: string;
  type: 'buy' | 'sell';
  entry: number;
  stopLoss: number;
  takeProfit: number;
  riskReward: number;
  confidence: number;
  reasoning: string;
}

export interface ChartAnalysis {
  id: string;
  timestamp: Date;
  filename: string;
  imageUrl: string;
  symbol?: string;
  timeframe?: string;
  currentPrice?: number;
  trend: 'bullish' | 'bearish' | 'sideways';
  levels: TechnicalLevel[];
  patterns: ChartPattern[];
  signals: TradingSignal[];
  summary: string;
  processing: boolean;
}

export interface APIConfig {
  id: string;
  name: string;
  type: 'openai' | 'anthropic' | 'google' | 'mcp' | 'custom';
  endpoint?: string;
  apiKey?: string;
  model?: string;
  enabled: boolean;
}

export type TimeFrame = '1m' | '5m' | '15m' | '30m' | '1h' | '4h' | '1d';

export type AnalyzerType = 'scalping' | 'daytrading' | 'general';

export interface AnalysisSettings {
  timeframe: TimeFrame;
  apiConfig: APIConfig | null;
  analyzerType: AnalyzerType;
  includePatterns: boolean;
  includeSignals: boolean;
  includeLevels: boolean;
}