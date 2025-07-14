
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
  strongBuySignalPrediction?: StrongBuySignalOutput; // Optional: AI prediction for strong buy signal
  midTermPrediction?: PredictMidTermIncreaseOutput & { isLoading: boolean }; // Optional: AI prediction for mid-term buy
}

/**
 * Represents a single point of historical stock data, typically daily.
 * Used by TradingView service and StockChart component (for multi-day charts).
 */
export interface HistoricalStockData {
  date: string; // Using string 'YYYY-MM-DD' for chart library compatibility
  price: number; // Closing price in INR for the chart
}

/**
 * Represents a single point of historical intraday stock data (e.g., 5-minute).
 * Used for 1-day charts.
 */
export interface IntradayStockData {
  timestamp: string; // Using string like 'HH:mm' for chart display
  fullTimestamp: Date; // Keep the full Date object for tooltips etc.
  price: number; // Price in INR at that timestamp
}

/**
 * Represents the full historical data point structure from the service (daily).
 * Note: This differs from HistoricalStockData used by the chart.
 */
export interface HistoricalStockDataPoint {
  symbol: string;
  date: Date; // Actual Date object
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
 timestamp: Date; // Full Date object
 price: number; // Price in INR
 volume?: number; // Optional volume for intraday points
}

/**
 * Represents the AI prediction for sustained buying scenarios.
 */
export interface SustainedBuyingPrediction {
  predictedRisePercentage: string;
  analysis: string;
  isLoading: boolean; // To show loading state for this specific prediction
}

/**
 * Represents the output structure of the AI stock future change prediction flow.
 */
export interface StockFutureChangePrediction {
  symbol: string;
  direction: 'Likely Increase' | 'Likely Decrease' | 'Uncertain' | string; // string for fallback
  rationale: string;
}

/**
 * Represents a single row in the Nifty Option Chain.
 */
export interface NiftyOptionChainEntry {
  strikePrice: number;
  callOI: number | null;
  callChangeOI: number | null;
  callLTP: number | null;
  putOI: number | null;
  putChangeOI: number | null;
  putLTP: number | null;
}

/**
 * Represents the overall Nifty Option Chain data structure.
 */
export interface NiftyOptionChainData {
  underlyingValue: number | null; // e.g., Nifty Spot price
  expiryDate: string | null;
  data: NiftyOptionChainEntry[];
}

/**
 * Input for the PCR Direction Prediction AI Flow.
 */
export interface PcrDirectionPredictionInput {
  currentOverallPcr: number;
  niftySpotPrice: number;
  highestCallOIStrike: number | null;
  highestPutOIStrike: number | null;
  totalCallOI: number;
  totalPutOI: number;
  marketSentiment: string; // General market sentiment
}

/**
 * Output structure for a single day's PCR prediction.
 */
export interface PcrDayPrediction {
  direction: 'Increase' | 'Decrease' | 'Stable' | 'Uncertain';
  rationale: string;
}

/**
 * Output for the PCR Direction Prediction AI Flow.
 */
export interface PcrDirectionPredictionOutput {
  next2Days: PcrDayPrediction;
  next3Days: PcrDayPrediction;
}

/**
 * State for storing PCR prediction in the component.
 */
export interface PcrPredictionState {
  prediction: PcrDirectionPredictionOutput | null;
  isLoading: boolean;
  error: string | null;
}

/**
 * Represents an entry in the PCR history for the live chart.
 */
export interface PcrHistoryEntry {
  time: string; // ISO string timestamp
  pcr: number;
}

/**
 * Represents an entry in the Volume history for the live chart.
 */
export interface VolumeHistoryEntry {
  time: string; // Formatted time HH:mm
  volume: number;
}

/**
 * Input for the Strong Buy Signal Prediction AI Flow.
 */
export interface PredictStrongBuySignalInput {
  symbol: string;
  currentPrice: number;
  recentVolumeIncreasePercent: number;
  sustainedDurationMinutes: number;
  historicalData: string; // JSON string of daily {date, close, volume} for last 60-90 days
  worldScenario?: string;
}

/**
 * Output for the Strong Buy Signal Prediction AI Flow.
 */
export interface StrongBuySignalOutput {
  signalStrength: 'Strong Buy' | 'Moderate Buy' | 'Neutral' | 'Hold' | 'Avoid' | string; // string for robustness
  confidence: 'High' | 'Medium' | 'Low' | string;
  predictedOutcome6Days: string;
  rationale: string;
  isLoading?: boolean; // For UI state management
}

/**
 * Input for the Mid-Term Increase Prediction AI Flow.
 */
export interface PredictMidTermIncreaseInput {
  symbol: string;
  currentPrice: number;
  recentVolumeChangePercent: number;
  historicalData: string; // JSON string of daily {date, close, volume} for last 3-6 months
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
