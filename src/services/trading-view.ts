/**
 * @fileoverview Service for retrieving historical stock data.
 * Intended source: Fyers or similar platform providing historical data.
 * NOTE: This is currently a MOCK implementation.
 */

// IMPORTANT: Replace with your actual API credentials for HISTORICAL data
const HISTORICAL_API_KEY = 'RsrL4HyT'; // User Provided API Key for historical data source
const HISTORICAL_SECRET_KEY = 'a113ebe8-eccf-4493-8de7-4806cb74da17'; // User Provided Secret Key for historical data source
// These keys are placeholders for a potential real implementation.
// The current mock functions do not use these keys.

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
* Represents a single point of intraday stock data.
*/
export interface IntradayStockDataPoint {
 symbol: string;
 timestamp: Date; // Full timestamp including time
 price: number;
}


/**
 * Asynchronously retrieves historical stock data for a given stock symbol.
 * Intended source: TradingView/Fyers Historical API.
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
  // TODO: Replace with actual API call using HISTORICAL_API_KEY and HISTORICAL_SECRET_KEY.

  const data: HistoricalStockDataPoint[] = [];
  let currentDate = new Date(from);
  // Ensure time components are zeroed out for date comparison
  currentDate.setHours(0, 0, 0, 0);
  const endDate = new Date(to);
  endDate.setHours(0, 0, 0, 0);

  // Initial starting price typical for INR stocks
  let lastClose = Math.random() * 3000 + 100; // Starting price between 100 and 3100 INR
  // Specific start for Adani Green for more realistic daily changes in mock
  if (symbol === 'ADANIGREEN.NS') {
    lastClose = 900 + Math.random() * 100; // Start around 900-1000 for daily mock
  }


  console.log(`[Mock Historical API] Generating DAILY data for ${symbol} from ${from.toDateString()} to ${to.toDateString()}`);
  // console.log(`[Mock Historical API] Using Key: ${HISTORICAL_API_KEY.substring(0,4)}... (Not actually used)`);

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

   console.log(`[Mock Historical API] Generated ${data.length} daily data points for ${symbol}`);

  return data;
}


/**
 * Asynchronously retrieves historical intraday (e.g., 5-minute) stock data for a given stock symbol for the latest available trading day.
 * Intended source: TradingView/Fyers or similar.
 *
 * @param symbol The stock symbol to retrieve data for (e.g., 'RELIANCE.NS').
 * @param latestPrice The most recent known price, used as a starting point for simulation.
 * @returns A promise that resolves to an array of IntradayStockDataPoint objects.
 */
export async function getHistoricalIntradayStockData(
  symbol: string,
  latestPrice: number | null
): Promise<IntradayStockDataPoint[]> {
  // --- Mock Implementation ---
  // TODO: Replace with actual API call using HISTORICAL_API_KEY and HISTORICAL_SECRET_KEY.

  const data: IntradayStockDataPoint[] = [];
  const now = new Date();
  let tradingDay = new Date(now);

  // Determine the most recent trading day (simple logic: if weekend/before market open, use previous day)
  const dayOfWeek = now.getDay();
  const hour = now.getHours();
  if (dayOfWeek === 0) { // Sunday
      tradingDay.setDate(now.getDate() - 2);
  } else if (dayOfWeek === 6) { // Saturday
      tradingDay.setDate(now.getDate() - 1);
  } else if (hour < 9 || (hour === 9 && now.getMinutes() < 15)) { // Before market open (9:15 AM IST)
      // If it's Monday before open, go back to Friday
      tradingDay.setDate(now.getDate() - (dayOfWeek === 1 ? 3 : 1));
  }
  // Set time to market open for simulation start
  tradingDay.setHours(9, 15, 0, 0);

  // Use latestPrice as a base, or generate a random one if not available
  let currentPrice = latestPrice ?? Math.random() * 3000 + 100;
  if (symbol === 'ADANIGREEN.NS' && latestPrice === null) {
      currentPrice = 905.00; // Start intraday mock near target if no latest price provided
  } else if (symbol === 'ADANIGREEN.NS' && latestPrice !== null) {
      currentPrice = latestPrice; // Use the provided price for Adani Green
  }


  const marketCloseHour = 15;
  const marketCloseMinute = 30;

  const endTime = new Date(tradingDay);
  endTime.setHours(marketCloseHour, marketCloseMinute, 0, 0);

  console.log(`[Mock Historical API] Generating INTRADAY data for ${symbol} for ${tradingDay.toDateString()}`);
  // console.log(`[Mock Historical API] Using Key: ${HISTORICAL_API_KEY.substring(0,4)}... (Not actually used)`);


  let currentTime = new Date(tradingDay);

  while (currentTime <= endTime) {
      // Simulate price fluctuation every 5 minutes
      // Make intraday fluctuations smaller, especially for the specific stock
      const fluctuationSize = symbol === 'ADANIGREEN.NS' ? 0.001 : 0.005; // Smaller: +/- 0.05% vs +/- 0.25%
      const changeFactor = (Math.random() - 0.495) * 2 * fluctuationSize;
      currentPrice = currentPrice * (1 + changeFactor);
      currentPrice = Math.max(1, currentPrice); // Ensure price > 0

      data.push({
          symbol: symbol,
          timestamp: new Date(currentTime), // Store the specific timestamp
          price: parseFloat(currentPrice.toFixed(2)),
      });

      // Increment time by 5 minutes
      currentTime.setMinutes(currentTime.getMinutes() + 5);

       // Don't generate data past current time if simulating today
       if (tradingDay.toDateString() === now.toDateString() && currentTime > now) {
           break;
       }

  }

   console.log(`[Mock Historical API] Generated ${data.length} intraday data points for ${symbol}`);

  // If no data was generated (e.g., called before market open), return empty
  if (data.length === 0 && tradingDay.toDateString() === now.toDateString() && (hour < 9 || (hour === 9 && now.getMinutes() < 15))) {
      console.log(`[Mock Historical API] Market not open yet for ${symbol}, returning no intraday data.`);
  } else if (data.length === 0) {
       console.log(`[Mock Historical API] No intraday data generated for ${symbol} on ${tradingDay.toDateString()} (could be holiday or issue).`);
  }


  return data;
}
