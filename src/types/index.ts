
export interface StockInfo {
  symbol: string;
  name: string;
  price: number | null;
  volume: number | null;
  timestamp: Date | null;
  volumeChangePercent?: number; // Optional: Calculated percentage change
}

export interface HistoricalStockData {
  date: string; // Using string for chart compatibility
  price: number;
}

export interface PredictionResult {
  symbol: string;
  prediction: string;
}
