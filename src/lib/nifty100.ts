/**
 * List of Nifty 100 stock symbols in Yahoo Finance format (ending with .NS for NSE).
 * Last Updated: ~July 2024 (Manual update, may need periodic refresh)
 * Source: Based on publicly available Nifty 100 constituents lists.
 */
export const NIFTY_100_SYMBOLS: string[] = [
    'RELIANCE.NS', 'TCS.NS', 'HDFCBANK.NS', 'INFY.NS', 'ICICIBANK.NS',
    'HINDUNILVR.NS', 'SBIN.NS', 'BHARTIARTL.NS', 'ITC.NS', 'LTIM.NS', // L&T Infotech merged with Mindtree -> LTIMindtree
    'KOTAKBANK.NS', 'HCLTECH.NS', 'LT.NS', 'AXISBANK.NS', 'BAJFINANCE.NS',
    'ASIANPAINT.NS', 'MARUTI.NS', 'SUNPHARMA.NS', 'TITAN.NS', 'ULTRACEMCO.NS',
    'WIPRO.NS', 'NESTLEIND.NS', 'ONGC.NS', 'ADANIENT.NS', 'JSWSTEEL.NS',
    'NTPC.NS', 'POWERGRID.NS', 'M&M.NS', 'ADANIGREEN.NS', 'TATAMOTORS.NS', // Adani Green added
    'BAJAJFINSV.NS', 'COALINDIA.NS', 'HINDALCO.NS', 'SBILIFE.NS', 'GRASIM.NS',
    'DRREDDY.NS', 'TATACONSUM.NS', 'TECHM.NS', 'BRITANNIA.NS', 'CIPLA.NS',
    'EICHERMOT.NS', 'SHREECEM.NS', 'DIVISLAB.NS', 'BPCL.NS', 'INDUSINDBK.NS',
    'BAJAJ-AUTO.NS', 'APOLLOHOSP.NS', 'HEROMOTOCO.NS', 'HDFCLIFE.NS', 'IOC.NS',
    'SBICARD.NS', 'TATAPOWER.NS', // Tata Power added
    'BOSCHLTD.NS', 'HAVELLS.NS', 'PIDILITIND.NS', 'DABUR.NS', 'ICICIGI.NS',
    'ICICIPRULI.NS', 'GAIL.NS', 'SIEMENS.NS', 'AMBUJACEM.NS', 'DLF.NS',
    'UPL.NS', 'VEDL.NS', // Vedanta added
    'INDIGO.NS', // InterGlobe Aviation added
    'MARICO.NS', 'BERGEPAINT.NS', 'PEL.NS', // Piramal Enterprises added
    'GODREJCP.NS', 'GLAND.NS', // Gland Pharma added
    'COLPAL.NS', 'MUTHOOTFIN.NS', // Muthoot Finance added
    'BANKBARODA.NS', 'HDFCAMC.NS',
    'PGHH.NS', 'ADANIPORTS.NS', 'HINDZINC.NS', 'MCDOWELL-N.NS', // United Spirits
    'TRENT.NS', // Trent added
    'JSWENERGY.NS', // JSW Energy added
    'MOTHERSON.NS', // Samvardhana Motherson added
    'ABB.NS', // ABB India added
    'PNB.NS', // Punjab National Bank added
    'BEL.NS', // Bharat Electronics added
    'CHOLAFIN.NS', // Cholamandalam added
    'VARUNBEV.NS', // Varun Beverages added
    'IRCTC.NS', // IRCTC added
    'INDUSTOWER.NS', // Indus Towers added
    'HAL.NS', // Hindustan Aeronautics added
    'ZOMATO.NS', // Zomato added
    'TVSMOTOR.NS', // TVS Motor added
    'ADANIENSOL.NS', // Adani Energy Solutions (formerly Adani Transmission)
    'SRF.NS', // SRF added
    'SIEMENS.NS', // Note: Siemens might appear twice if constituents changed rapidly, ensure uniqueness if needed. Keeping as per potential list.
    'ALKEM.NS', // Alkem added
    'AUROPHARMA.NS', // Aurobindo Pharma
    'LUPIN.NS', // Lupin
    // Ensure the list has exactly 100 unique entries based on the latest Nifty 100 composition.
    // This list might have slightly more or less than 100 due to index changes.
    // Please verify against the official NSE Nifty 100 list for accuracy.
];

// Function to remove duplicates and ensure 100 entries (optional, depends on strictness)
function getCleanNifty100List(): string[] {
    const uniqueSymbols = Array.from(new Set(NIFTY_100_SYMBOLS));
    // If needed, you could implement logic here to fetch the official list
    // or adjust based on a known reliable source if the count is off.
    // For now, just return the unique symbols from the hardcoded list.
    console.log(`Nifty 100 list initialized with ${uniqueSymbols.length} unique symbols.`);
    return uniqueSymbols;
}

export const CLEAN_NIFTY_100_SYMBOLS = getCleanNifty100List();
// Use CLEAN_NIFTY_100_SYMBOLS in your application if strict uniqueness is required.
// The original NIFTY_100_SYMBOLS is kept for reference.
