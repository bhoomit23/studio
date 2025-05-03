/**
 * Represents historical stock data.
 */
export interface HistoricalStockData {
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
 * Asynchronously retrieves historical stock data for a given stock symbol from TradingView.
 *
 * @param symbol The stock symbol to retrieve data for.
 * @param from The start date for the historical data.
 * @param to The end date for the historical data.
 * @returns A promise that resolves to an array of HistoricalStockData objects.
 */
export async function getHistoricalStockData(
  symbol: string,
  from: Date,
  to: Date
): Promise<HistoricalStockData[]> {
  // TODO: Implement this by calling a real TradingView API or scraping (respecting terms of service).
  // Generating random historical data for demonstration purposes.

  const data: HistoricalStockData[] = [];
  let currentDate = new Date(from);
  let lastClose = Math.random() * 1000 + 50; // Starting price

  while (currentDate <= to) {
    const changeFactor = (Math.random() - 0.48) * 0.05; // Small daily change, slightly biased upwards
    const open = parseFloat((lastClose * (1 + (Math.random() - 0.5) * 0.01)).toFixed(2)); // Open near last close
    let close = parseFloat((lastClose * (1 + changeFactor)).toFixed(2));
    close = Math.max(1, close); // Ensure price doesn't go below 1

    const high = parseFloat(Math.max(open, close * (1 + Math.random() * 0.02)).toFixed(2)); // High slightly above open/close
    const low = parseFloat(Math.min(open, close * (1 - Math.random() * 0.02)).toFixed(2)); // Low slightly below open/close

    const volume = Math.floor(Math.random() * 5000000 + 100000); // Random volume

    data.push({
      symbol: symbol,
      date: new Date(currentDate),
      open: Math.max(1, open), // Ensure positive
      close: Math.max(1, close),
      high: Math.max(1, high),
      low: Math.max(1, low),
      volume: volume,
    });

    lastClose = close;
    currentDate.setDate(currentDate.getDate() + 1); // Move to the next day
  }

  return data;
}
