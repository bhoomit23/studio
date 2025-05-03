/**
 * Represents historical stock data point.
 */
export interface HistoricalStockDataPoint {
  /**
   * The stock ticker symbol.
   */
  symbol: string;
  /**
   * The date of the stock data.
   */
  date: Date;
  /**
   * The opening price of the stock.
   */
  open: number;
  /**
   * The closing price of the stock.
   */
  close: number;
  /**
   * The highest price of the stock.
   */
  high: number;
  /**
   * The lowest price of the stock.
   */
  low: number;
  /**
   * The volume of the stock.
   */
  volume: number;
}

/**
 * Asynchronously retrieves historical stock data for a given stock symbol.
 * Intended source: TradingView.
 *
 * @param symbol The stock symbol to retrieve data for (e.g., 'RELIANCE.NS').
 * @param from The start date for the historical data (inclusive).
 * @param to The end date for the historical data (inclusive).
 * @returns A promise that resolves to an array of HistoricalStockDataPoint objects.
 */
export async function getHistoricalStockData(
  symbol: string,
  from: Date,
  to: Date
): Promise<HistoricalStockDataPoint[]> {
  // --- Mock Implementation ---
  // TODO: Replace with actual TradingView API call or reliable scraping (respecting terms of service).

  const data: HistoricalStockDataPoint[] = [];
  let currentDate = new Date(from);
  // Ensure time components are zeroed out for date comparison
  currentDate.setHours(0, 0, 0, 0);
  const endDate = new Date(to);
  endDate.setHours(0, 0, 0, 0);

  // Initial starting price typical for INR stocks
  let lastClose = Math.random() * 3000 + 100; // Starting price between 100 and 3100 INR

  console.log(`[Mock TradingView] Generating data for ${symbol} from ${from.toDateString()} to ${to.toDateString()}`);

  while (currentDate <= endDate) {
    // Simulate weekends (skip Saturday and Sunday)
    const dayOfWeek = currentDate.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
        currentDate.setDate(currentDate.getDate() + 1);
        continue;
    }

    const changeFactor = (Math.random() - 0.48) * 0.05; // Small daily change, slightly biased upwards
    const open = parseFloat((lastClose * (1 + (Math.random() - 0.5) * 0.01)).toFixed(2)); // Open near last close
    let close = parseFloat((lastClose * (1 + changeFactor)).toFixed(2));
    close = Math.max(1, close); // Ensure price doesn't go below 1 INR

    // Ensure high >= max(open, close) and low <= min(open, close)
    let high = Math.max(open, close);
    high = parseFloat((high * (1 + Math.random() * 0.02)).toFixed(2)); // High slightly above max(open, close)

    let low = Math.min(open, close);
    low = parseFloat((low * (1 - Math.random() * 0.02)).toFixed(2)); // Low slightly below min(open, close)
    low = Math.max(0.01, low); // Ensure low is positive


    const volume = Math.floor(Math.random() * 5000000 + 100000); // Random volume

    data.push({
      symbol: symbol,
      date: new Date(currentDate), // Store the specific date
      open: Math.max(0.01, open), // Ensure positive
      close: Math.max(0.01, close),
      high: Math.max(0.01, high),
      low: Math.max(0.01, low),
      volume: volume,
    });

    lastClose = close;
    currentDate.setDate(currentDate.getDate() + 1); // Move to the next day
  }

   console.log(`[Mock TradingView] Generated ${data.length} data points for ${symbol}`);

  return data;
}
