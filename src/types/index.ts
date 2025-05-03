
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
}

/**
 * Represents a single point of historical stock data, typically daily.
 * Used by TradingView service and StockChart component.
 */
export interface HistoricalStockData {
  date: string; // Using string 'YYYY-MM-DD' for chart library compatibility
  price: number; // Closing price in INR for the chart
}

/**
* Represents the output structure of the AI stock price prediction flow.
*/
export interface PredictionResult {
  symbol: string; // Ensure symbol is part of the prediction result type
  prediction: string; // The textual prediction from the AI
}

/**
 * Represents the full historical data point structure from the service.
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
