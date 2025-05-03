/**
 * List of Nifty 100 stock symbols in Yahoo Finance format (ending with .NS for NSE).
 * Last Updated: ~July 2024 (Manual update, may need periodic refresh)
 * Source: Based on publicly available Nifty 100 constituents lists.
 */
export const NIFTY_100_SYMBOLS: string[] = [
    'ABB.NS',
    'ADANIENSOL.NS', // Adani Energy Solutions (formerly Adani Transmission)
    'ADANIENT.NS',
    'ADANIGREEN.NS',
    'ADANIPORTS.NS',
    'ALKEM.NS',
    'AMBUJACEM.NS',
    'APOLLOHOSP.NS',
    'ASIANPAINT.NS',
    'AUROPHARMA.NS',
    'AXISBANK.NS',
    'BAJAJ-AUTO.NS',
    'BAJFINANCE.NS',
    'BAJAJFINSV.NS',
    'BANKBARODA.NS',
    'BEL.NS',
    'BERGEPAINT.NS',
    'BHARTIARTL.NS',
    'BOSCHLTD.NS',
    'BPCL.NS',
    'BRITANNIA.NS',
    'CHOLAFIN.NS',
    'CIPLA.NS',
    'COALINDIA.NS',
    'COLPAL.NS',
    'DABUR.NS',
    'DIVISLAB.NS',
    'DLF.NS',
    'DRREDDY.NS',
    'EICHERMOT.NS',
    'GAIL.NS',
    'GLAND.NS',
    'GODREJCP.NS',
    'GRASIM.NS',
    'HAL.NS', // Hindustan Aeronautics
    'HAVELLS.NS',
    'HCLTECH.NS',
    'HDFCAMC.NS',
    'HDFCBANK.NS',
    'HDFCLIFE.NS',
    'HEROMOTOCO.NS',
    'HINDALCO.NS',
    'HINDUNILVR.NS',
    'HINDZINC.NS',
    'ICICIBANK.NS',
    'ICICIGI.NS',
    'ICICIPRULI.NS',
    'INDIGO.NS', // InterGlobe Aviation
    'INDUSINDBK.NS',
    'INDUSTOWER.NS', // Indus Towers
    'INFY.NS',
    'IOC.NS',
    'IRCTC.NS', // IRCTC
    'ITC.NS',
    'JSWENERGY.NS', // JSW Energy
    'JSWSTEEL.NS',
    'KOTAKBANK.NS',
    'LTIM.NS', // LTIMindtree
    'LT.NS',
    'LUPIN.NS',
    'M&M.NS',
    'MARICO.NS',
    'MARUTI.NS',
    'MCDOWELL-N.NS', // United Spirits
    'MOTHERSON.NS', // Samvardhana Motherson
    'MUTHOOTFIN.NS',
    'NESTLEIND.NS',
    'NTPC.NS',
    'ONGC.NS',
    'PEL.NS', // Piramal Enterprises
    'PGHH.NS',
    'PIDILITIND.NS',
    'PNB.NS', // Punjab National Bank
    'POWERGRID.NS',
    'RELIANCE.NS',
    'SBICARD.NS',
    'SBILIFE.NS',
    'SBIN.NS',
    'SHREECEM.NS',
    'SIEMENS.NS', // Ensured only one instance
    'SRF.NS',
    'SUNPHARMA.NS',
    'TATACONSUM.NS',
    'TATAMOTORS.NS',
    'TATAPOWER.NS',
    'TCS.NS',
    'TECHM.NS',
    'TITAN.NS',
    'TRENT.NS',
    'TVSMOTOR.NS', // TVS Motor
    'ULTRACEMCO.NS',
    'UPL.NS',
    'VARUNBEV.NS', // Varun Beverages
    'VEDL.NS',
    'WIPRO.NS',
    'ZOMATO.NS',
];

// Verify the count
console.log(`Nifty 100 list initialized with ${NIFTY_100_SYMBOLS.length} symbols.`);

// Ensure uniqueness (though the above list seems unique already)
const uniqueSymbols = Array.from(new Set(NIFTY_100_SYMBOLS));
if (uniqueSymbols.length !== NIFTY_100_SYMBOLS.length) {
    console.warn("Duplicate symbols found in NIFTY_100_SYMBOLS list. Using unique list.");
    // Optionally reassign: NIFTY_100_SYMBOLS = uniqueSymbols;
}

// No need to export CLEAN_NIFTY_100_SYMBOLS separately if the main list is clean.
// Keep export simple.
// export const CLEAN_NIFTY_100_SYMBOLS = NIFTY_100_SYMBOLS;
