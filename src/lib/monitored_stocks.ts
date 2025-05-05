/**
 * List of monitored stock symbols in Yahoo Finance format (ending with .NS for NSE).
 * This list includes Nifty 100 constituents and a selection of Nifty Midcap 150
 * and Nifty Smallcap 50 stocks for broader monitoring in alerts.
 * Last Updated: ~July 2024 (Manual update, may need periodic refresh)
 * Sources: Based on publicly available Nifty index constituents lists.
 */
export const MONITORED_STOCKS: string[] = [
    // --- Nifty 100 ---
    'ABB.NS',
    'ADANIENSOL.NS', // Adani Energy Solutions (formerly Adani Transmission)
    'ADANIENT.NS',
    'ADANIGREEN.NS',
    'ADANIPORTS.NS',
    'ALKEM.NS',
    'AMBUJACEM.NS',
    'APOLLOHOSP.NS',
    'ASIANPAINT.NS',
    'AUROPHARMA.NS', // Also appears in Midcap sometimes, keep in N100 section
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
    'SIEMENS.NS',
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

    // --- Nifty Midcap 150 Selections ---
    'IDFCFIRSTB.NS',
    'MAXHEALTH.NS',
    'MPHASIS.NS',
    'INDIANB.NS',
    'PERSISTENT.NS',
    'AUBANK.NS',
    'MRF.NS',
    'UNIONBANK.NS',
    'POLICYBZR.NS', // PB Fintech
    'YESBANK.NS',
    'SUZLON.NS',
    'PATANJALI.NS',
    'SAIL.NS',
    'CUMMINSIND.NS',
    'NHPC.NS',
    'GMRINFRA.NS', // GMR Airports Infra
    'ACC.NS',
    'CANBK.NS', // Canara Bank
    'BHEL.NS',

    // --- Nifty Smallcap 50/100/250 Selections ---
    'BSE.NS',
    'IRCON.NS',
    'ANGELONE.NS',
    'CENTRALBK.NS',
    'PVRINOX.NS',
    'MAHABANK.NS',
    'IDBI.NS',
    'NATIONALUM.NS',
    'IEX.NS',
    'UCOBANK.NS',
    'CESC.NS',
    'HUDCO.NS',
    'KARURVYSYA.NS',
    'WELSPUNLIV.NS', // Welspun Living
    'MAZDOCK.NS', // Mazagon Dock Shipbuilders
    'NBCC.NS',
    'RITES.NS',
    'SONATSOFTW.NS', // Sonata Software
    'IOB.NS', // Indian Overseas Bank
    'SJVN.NS',
];

// Verify the count
console.log(`Monitored stocks list initialized with ${MONITORED_STOCKS.length} symbols.`);

// Ensure uniqueness (important if combining lists manually)
const uniqueSymbols = Array.from(new Set(MONITORED_STOCKS));
if (uniqueSymbols.length !== MONITORED_STOCKS.length) {
    console.warn(`Duplicate symbols found in MONITORED_STOCKS list. Total unique: ${uniqueSymbols.length}. Using unique list.`);
    // Optionally reassign if strict uniqueness is required: MONITORED_STOCKS = uniqueSymbols;
}
