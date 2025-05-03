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
 * NOTE: THIS IS A MOCK IMPLEMENTATION. IT DOES NOT FETCH REAL DATA.
 *
 * @param symbol The stock symbol to retrieve data for (e.g., 'RELIANCE.NS').
 * @returns A promise that resolves to a StockData object.
 */
export async function getStockData(symbol: string): Promise<StockData> {
  // --- Mock Implementation ---
  // TODO: Replace with actual MoneyControl API call or reliable scraping (respecting terms of service).

  // Simulate somewhat realistic price fluctuations typical for INR stocks
  let basePrice;
  if (symbol === 'ADANIGREEN.NS') {
    // Set a specific base for ADANIGREEN.NS closer to the expected value (~905)
    basePrice = previousPrices[symbol] || 905 + (Math.random() - 0.5) * 20; // Start near 905 if not cached
  } else {
    // Use hash for other symbols
    basePrice = previousPrices[symbol] || simpleSymbolHash(symbol);
  }

  // Apply smaller fluctuation for the specific stock, larger for others
  const fluctuationRange = symbol === 'ADANIGREEN.NS' ? 0.005 : 0.02; // +/- 0.25% for ADANIGREEN, +/- 1% for others
  const changeFactor = (Math.random() - 0.5) * 2 * fluctuationRange;
  let newPrice = basePrice * (1 + changeFactor);
  newPrice = Math.max(1, newPrice); // Ensure price is at least 1 INR

  previousPrices[symbol] = newPrice; // Update cache for next fetch simulation

  // Log the mock price and add a warning
  console.log(`[Mock MoneyControl] Fetched price for ${symbol}: ₹${newPrice.toFixed(2)}`);
  console.warn(`[Mock MoneyControl] WARNING: Displaying MOCK price data for ${symbol}. Real API integration needed for accuracy.`);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, Math.random() * 50 + 20)); // 20-70ms delay

  return {
    symbol: symbol,
    price: parseFloat(newPrice.toFixed(2)), // Return with 2 decimal places
    timestamp: new Date(),
  };
}
