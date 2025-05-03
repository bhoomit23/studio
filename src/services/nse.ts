/**
 * Represents stock volume information.
 */
export interface StockVolume {
  /**
   * The stock ticker symbol.
   */
  symbol: string;
  /**
   * The volume of the stock.
   */
  volume: number;
  /**
   * The timestamp of the volume data.
   */
  timestamp: Date;
}

// Cache for previous volumes to simulate change
const previousVolumes: Record<string, number> = {};

/**
 * Asynchronously retrieves stock volume information for a given stock symbol from NSE.
 *
 * @param symbol The stock symbol to retrieve volume data for.
 * @returns A promise that resolves to a StockVolume object.
 */
export async function getStockVolume(symbol: string): Promise<StockVolume> {
  // TODO: Implement this by calling a real NSE API or scraping (respecting terms of service).
  // Using random data for demonstration purposes.

  // Simulate somewhat realistic volume fluctuations
  const baseVolume = previousVolumes[symbol] || Math.random() * 5000000 + 100000; // Base volume between 100k and 5.1M
  const changeFactor = (Math.random() - 0.45) * 0.2; // Allow +/- 10% change roughly centered around positive
  let newVolume = Math.max(5000, Math.floor(baseVolume * (1 + changeFactor))); // Ensure volume is at least 5k

   // Introduce occasional large spikes/dips for alert testing
   if (Math.random() < 0.05) { // 5% chance of a large change
       const spikeFactor = Math.random() > 0.5 ? (Math.random() * 1.5 + 1.5) : (1 / (Math.random() * 1.5 + 1.5)); // Spike between 1.5x-3x or dip to 1/3 - 1/1.5
       newVolume = Math.max(5000, Math.floor(newVolume * spikeFactor));
       console.log(`Injecting volume spike/dip for ${symbol}: factor ${spikeFactor.toFixed(2)}`);
   }


  previousVolumes[symbol] = newVolume; // Update cache

  return {
    symbol: symbol,
    volume: newVolume,
    timestamp: new Date(),
  };
}
