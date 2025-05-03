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

// Simple hash function for pseudo-stable base price
function simpleSymbolHash(symbol: string): number {
  let hash = 0;
  for (let i = 0; i < symbol.length; i++) {
    const char = symbol.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0; // Convert to 32bit integer
  }
  // Map hash to a price range (e.g., 100 - 5000 INR)
  const minPrice = 100;
  const maxPrice = 5000;
  // Use Math.abs and modulo to constrain the hash result
  return minPrice + (Math.abs(hash) % (maxPrice - minPrice + 1));
}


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
  // Use hash for initial base price if not in cache, otherwise use cached price
  const basePrice = previousPrices[symbol] || simpleSymbolHash(symbol);
  const changeFactor = (Math.random() - 0.5) * 0.02; // Allow +/- 1% change per fetch simulation
  let newPrice = basePrice * (1 + changeFactor);
  newPrice = Math.max(1, newPrice); // Ensure price is at least 1 INR

  previousPrices[symbol] = newPrice; // Update cache for next fetch simulation

  // console.log(`[Mock MoneyControl] Fetched price for ${symbol}: ₹${newPrice.toFixed(2)}`);

  return {
    symbol: symbol,
    price: parseFloat(newPrice.toFixed(2)), // Return with 2 decimal places
    timestamp: new Date(),
  };
}
