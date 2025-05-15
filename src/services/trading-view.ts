/**
 * @fileoverview Service for retrieving historical stock data.
 * Intended source: TradingView/Fyers or similar, now potentially Angel One.
 * NOTE: This is currently a MOCK implementation. Needs update for Angel One's historical API.
 */

// --- Angel One Configuration (Based on User Request) ---
const ANGEL_ONE_BASE_URL = 'https://apiconnect.angelone.in'; // User Provided Endpoint

// API Credentials (Potentially for Angel One Historical Data)
// These keys/credentials NEED to be used according to Angel One's specific authentication and historical data endpoints.
const ANGEL_ONE_HISTORICAL_API_KEY = 'RsrL4HyT'; // User Provided Key (Purpose: Historical?)
const ANGEL_ONE_HISTORICAL_SECRET_KEY = 'a113ebe8-eccf-4493-8de7-4806cb74da17'; // User Provided Key (Purpose: Historical?)
// Other potentially relevant keys provided by user:
const ANGEL_ONE_MARKET_API_KEY = 'SQrrvg8Z';
const ANGEL_ONE_MARKET_SECRET_KEY = '4689701a-bde5-465e-99a9-dddf265e9170';
const ANGEL_ONE_CLIENT_ID = 'PDRD1138';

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
 volume?: number;
}


/**
 * Asynchronously retrieves historical stock data for a given stock symbol.
 * Intended source: Angel One Historical API.
 * NOTE: THIS IS A MOCK IMPLEMENTATION. IT DOES NOT USE ANGEL ONE API.
 *
 * @param symbol The stock symbol to retrieve data for (e.g., 'RELIANCE.NS'). Format might need adjustment for Angel One.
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
  // TODO: Replace with actual Angel One API call using its historical data endpoint
  //       and appropriate authentication (likely involves access token + API keys).
  console.warn(`[Mock Historical API] Generating DAILY data for ${symbol}. INTENDED SOURCE: ${ANGEL_ONE_BASE_URL}`);
  // console.log(`[Mock Historical API] Using Placeholder Key: ${ANGEL_ONE_HISTORICAL_API_KEY.substring(0,4)}... (Not actually used)`);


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
      // Target 905 for ADANIGREEN.NS start
      lastClose = 974.00 + (Math.random() - 0.5) * 20; // Start around 974 for daily mock
  }


  console.log(`[Mock Historical API] Generating DAILY data for ${symbol} from ${from.toDateString()} to ${to.toDateString()}`);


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
   console.warn(`[Mock Historical API] WARNING: Displaying MOCK historical data for ${symbol}. Real Angel One API integration needed.`);

  return data;
}


/**
 * Asynchronously retrieves historical intraday (e.g., 5-minute) stock data for a given stock symbol for the latest available trading day.
 * Intended source: Angel One Intraday/Historical API.
 * NOTE: THIS IS A MOCK IMPLEMENTATION. IT DOES NOT USE ANGEL ONE API.
 *
 * @param symbol The stock symbol to retrieve data for (e.g., 'RELIANCE.NS'). Format might need adjustment for Angel One.
 * @param latestPrice The most recent known price, used as a starting point for simulation.
 * @returns A promise that resolves to an array of IntradayStockDataPoint objects.
 */
export async function getHistoricalIntradayStockData(
  symbol: string,
  latestPrice: number | null
): Promise<IntradayStockDataPoint[]> {
  // --- Mock Implementation ---
  // TODO: Replace with actual Angel One API call for intraday data.
  console.warn(`[Mock Historical API] Generating INTRADAY data for ${symbol}. INTENDED SOURCE: ${ANGEL_ONE_BASE_URL}`);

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
  let currentVolume = Math.floor(Math.random() * 200000 + 50000); // Initial mock volume for intraday

  if (symbol === 'ADANIGREEN.NS') {
      currentPrice = latestPrice ?? (974.00 + (Math.random() - 0.5) * 2);
      currentVolume = Math.floor(Math.random() * 150000 + 70000); // Slightly different base for ADANIGREEN
  }


  const marketCloseHour = 15;
  const marketCloseMinute = 30;

  const endTime = new Date(tradingDay);
  endTime.setHours(marketCloseHour, marketCloseMinute, 0, 0);

  console.log(`[Mock Historical API] Generating INTRADAY data for ${symbol} for ${tradingDay.toDateString()} from 9:15 AM`);


  let currentTime = new Date(tradingDay);

  while (currentTime <= endTime) {
      // Simulate price fluctuation every 5 minutes
      const priceFluctuationSize = symbol === 'ADANIGREEN.NS' ? 0.0005 : 0.0025; // smaller fluctuations for intraday
      const priceChangeFactor = (Math.random() - 0.495) * 2 * priceFluctuationSize;
      currentPrice = currentPrice * (1 + priceChangeFactor);
      currentPrice = Math.max(1, currentPrice);

      const volumeFluctuationSize = 0.05; // Volume can fluctuate by +/- 5% each interval
      const volumeChangeFactor = (Math.random() - 0.48) * 2 * volumeFluctuationSize;
      currentVolume = Math.floor(currentVolume * (1 + volumeChangeFactor));
      currentVolume = Math.max(500, currentVolume); // Minimum volume of 500

      data.push({
          symbol: symbol,
          timestamp: new Date(currentTime),
          price: parseFloat(currentPrice.toFixed(2)),
          volume: currentVolume,
      });

      // Increment time by 5 minutes
      currentTime.setMinutes(currentTime.getMinutes() + 5);

       // Don't generate data past current time if simulating today
       if (tradingDay.toDateString() === now.toDateString() && currentTime > now) {
           break;
       }
  }

   console.log(`[Mock Historical API] Generated ${data.length} intraday data points for ${symbol}`);
   console.warn(`[Mock Historical API] WARNING: Displaying MOCK intraday data for ${symbol}. Real Angel One API integration needed.`);


  // If no data was generated (e.g., called before market open), return empty
  if (data.length === 0 && tradingDay.toDateString() === now.toDateString() && (hour < 9 || (hour === 9 && now.getMinutes() < 15))) {
      console.log(`[Mock Historical API] Market not open yet for ${symbol}, returning no intraday data.`);
  } else if (data.length === 0) {
       console.log(`[Mock Historical API] No intraday data generated for ${symbol} on ${tradingDay.toDateString()} (could be holiday or issue).`);
  }


  return data;
}

/*
// --- Placeholder for Real Angel One Historical Fetch ---
async function fetchHistoricalFromAngelOne(
    accessToken: string,
    symbolToken: string,
    interval: string, // e.g., 'FIVE_MINUTE', 'ONE_DAY'
    from: Date,
    to: Date
): Promise<any[]> { // Return type depends on Angel One's structure
    // TODO: Implement the actual API call to Angel One's historical endpoint
    // Reference: https://smartapi.angelbroking.com/docs/Historical
    const historicalUrl = `${ANGEL_ONE_BASE_URL}/rest/secure/angelbroking/historical/v1/getCandleData`; // EXAMPLE endpoint - VERIFY
    const requestBody = { // EXAMPLE body - VERIFY
        exchange: "NSE",
        symboltoken: symbolToken,
        interval: interval,
        fromdate: formatDateForAngelOne(from), // Format date as 'YYYY-MM-DD HH:mm'
        todate: formatDateForAngelOne(to)     // Format date as 'YYYY-MM-DD HH:mm'
    };

    try {
        const response = await fetch(historicalUrl, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${accessToken}`, // Common pattern, VERIFY
                'Content-Type': 'application/json',
                'X-PrivateKey': ANGEL_ONE_MARKET_API_KEY, // Or HISTORICAL key? VERIFY
                 // ... other required headers based on Angel One docs
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
             const errorBody = await response.text();
             console.error(`[Real Angel One Hist API] Error response body: ${errorBody}`);
             throw new Error(`Angel One Historical API error: ${response.status} ${response.statusText}`);
         }

        const data = await response.json();
        // TODO: Parse Angel One's candle data structure (likely an array of arrays)
        // Example: data?.data might be [[timestamp, open, high, low, close, volume], ...]
        return data?.data || [];

    } catch (error) {
        console.error("[Real Angel One Hist API] Error fetching historical data:", error);
        throw error;
    }
}

// --- Placeholder for Real Function Call ---
export async function getHistoricalStockData_REAL(...) {
    // 1. Get Access Token (using getAngelOneAccessToken or similar)
    // 2. Find Symbol Token
    // 3. Call fetchHistoricalFromAngelOne
    // 4. Map Angel One's response format to HistoricalStockDataPoint[] or IntradayStockDataPoint[]
}

function formatDateForAngelOne(date: Date): string {
    // Helper to format date as YYYY-MM-DD HH:mm (adjust as needed)
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}
*/
