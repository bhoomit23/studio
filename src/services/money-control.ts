/**
 * Represents stock data.
 */
export interface StockData {
  /**
   * The stock ticker symbol.
   */
  symbol: string;
  /**
   * The current price of the stock.
   */
  price: number;
  /**
   * The timestamp of the price data.
   */
  timestamp: Date;
}

// Cache for previous prices to simulate change
const previousPrices: Record<string, number> = {};

/**
 * Asynchronously retrieves stock data for a given stock symbol from MoneyControl.
 *
 * @param symbol The stock symbol to retrieve data for.
 * @returns A promise that resolves to a StockData object.
 */
export async function getStockData(symbol: string): Promise<StockData> {
  // TODO: Implement this by calling a real MoneyControl API or scraping (respecting terms of service).
  // Using random data for demonstration purposes.

  // Simulate somewhat realistic price fluctuations
  const basePrice = previousPrices[symbol] || Math.random() * 1000 + 50; // Base price between 50 and 1050
  const changeFactor = (Math.random() - 0.5) * 0.02; // Allow +/- 1% change
  const newPrice = Math.max(1, basePrice * (1 + changeFactor)); // Ensure price is at least 1

  previousPrices[symbol] = newPrice; // Update cache

  return {
    symbol: symbol,
    price: parseFloat(newPrice.toFixed(2)), // Return with 2 decimal places
    timestamp: new Date(),
  };
}
