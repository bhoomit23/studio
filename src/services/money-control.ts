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
 * Asynchronously retrieves stock data for a given stock symbol.
 * Intended source: MoneyControl.
 *
 * @param symbol The stock symbol to retrieve data for (e.g., 'RELIANCE.NS').
 * @returns A promise that resolves to a StockData object.
 */
export async function getStockData(symbol: string): Promise<StockData> {
  // --- Mock Implementation ---
  // TODO: Replace with actual MoneyControl API call or reliable scraping (respecting terms of service).

  // Simulate somewhat realistic price fluctuations typical for INR stocks
  // Base price varies greatly, using a broader range for mock
  const basePrice = previousPrices[symbol] || Math.random() * 4000 + 100; // Base price between 100 and 4100 INR
  const changeFactor = (Math.random() - 0.5) * 0.02; // Allow +/- 1% change
  let newPrice = basePrice * (1 + changeFactor);
  newPrice = Math.max(1, newPrice); // Ensure price is at least 1 INR

  previousPrices[symbol] = newPrice; // Update cache

  console.log(`[Mock MoneyControl] Fetched price for ${symbol}: ₹${newPrice.toFixed(2)}`);

  return {
    symbol: symbol,
    price: parseFloat(newPrice.toFixed(2)), // Return with 2 decimal places
    timestamp: new Date(),
  };
}
