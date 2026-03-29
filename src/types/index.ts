
/**
 * Represents real-time or latest fetched information for a stock.
 */
export interface StockInfo {
  symbol: string;
  name: string;
  price: number | null; // Price in INR
  volume: number | null;
  timestamp: Date | null;
  volumeChangePercent?: number; // Optional: Calculated percentage change for alerts
  sustainedBuyingPrediction?: SustainedBuyingPrediction; // Optional: AI prediction for sustained buying
  midTermPrediction?: PredictMidTermIncreaseOutput & { isLoading: boolean }; // Optional: AI prediction for mid-term buy
}

/**
 * Represents a single point of historical stock data, typically daily.
 */
export interface HistoricalStockData {
  date: string; // Using string 'YYYY-MM-DD'
  price: number;
}

/**
 * Represents a single point of historical intraday stock data.
 */
export interface IntradayStockData {
  timestamp: string; // 'HH:mm'
  fullTimestamp: Date;
  price: number;
}

/**
 * Represents the full historical data point structure from the service (daily).
 */
export interface HistoricalStockDataPoint {
  symbol: string;
  date: Date;
  open: number;
  close: number;
  high: number;
  low: number;
  volume: number;
}

/**
 * Represents the full intraday data point structure from the service.
 */
export interface IntradayStockDataPoint {
 symbol: string;
 timestamp: Date;
 price: number;
 volume?: number;
}

/**
 * Represents the AI prediction for sustained buying scenarios.
 */
export interface SustainedBuyingPrediction {
  predictedRisePercentage: string;
  analysis: string;
  isLoading: boolean;
}

/**
 * Represents the output structure of the AI stock future change prediction flow.
 */
export interface StockFutureChangePrediction {
  symbol: string;
  direction: 'Likely Increase' | 'Likely Decrease' | 'Uncertain' | string;
  rationale: string;
}

/**
 * Represents an entry in the Volume history for the live chart.
 */
export interface VolumeHistoryEntry {
  time: string; // Formatted time HH:mm
  volume: number;
}

/**
 * Input for the Mid-Term Increase Prediction AI Flow.
 */
export interface PredictMidTermIncreaseInput {
  symbol: string;
  currentPrice: number;
  recentVolumeChangePercent: number;
  historicalData: string; // JSON string of daily {date, close, volume}
  worldScenario?: string;
}

/**
 * Output for the Mid-Term Increase Prediction AI Flow.
 */
export interface PredictMidTermIncreaseOutput {
  isGoodBuy: boolean;
  predictedPriceChange: string;
  confidence: 'High' | 'Medium' | 'Low';
  rationale: string;
}

/**
 * Input for the Sector Performance Prediction AI Flow.
 */
export interface PredictSectorPerformanceInput {
  worldNews: string;
}

/**
 * Represents a single predicted sector's information.
 */
export interface PredictedSector {
    sector: string;
    rationale: string;
    confidence: 'High' | 'Medium' | 'Low' | string;
}

/**
 * Output for the Sector Performance Prediction AI Flow.
 */
export interface PredictSectorPerformanceOutput {
  predictedSectors: PredictedSector[];
}
