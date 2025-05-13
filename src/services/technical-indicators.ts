/**
 * @fileoverview Utility functions for calculating technical indicators.
 */

/**
 * Represents the Bollinger Bands values.
 */
export interface BollingerBands {
  upperBand: number | null;
  middleBand: number | null; // Simple Moving Average (SMA)
  lowerBand: number | null;
}

/**
 * Calculates the Simple Moving Average (SMA) for a given period.
 * @param prices Array of numbers (closing prices).
 * @param period The period for SMA calculation.
 * @returns The SMA value, or null if not enough data.
 */
function calculateSMA(prices: number[], period: number): number | null {
  if (prices.length < period) {
    return null;
  }
  const sum = prices.slice(-period).reduce((acc, price) => acc + price, 0);
  return sum / period;
}

/**
 * Calculates the Standard Deviation for a given period.
 * @param prices Array of numbers (closing prices).
 * @param period The period for standard deviation calculation.
 * @param sma The Simple Moving Average for the same period.
 * @returns The standard deviation value, or null if not enough data or SMA is null.
 */
function calculateStandardDeviation(prices: number[], period: number, sma: number | null): number | null {
  if (prices.length < period || sma === null) {
    return null;
  }
  const periodPrices = prices.slice(-period);
  const squaredDifferencesSum = periodPrices.reduce((acc, price) => acc + Math.pow(price - sma, 2), 0);
  const variance = squaredDifferencesSum / period;
  return Math.sqrt(variance);
}

/**
 * Calculates Bollinger Bands.
 * @param prices Array of numbers (closing prices).
 * @param period The period for the moving average (typically 20).
 * @param stdDevMultiplier The number of standard deviations (typically 2).
 * @returns An object containing the upper, middle (SMA), and lower bands.
 *          Returns null for bands if calculation is not possible (e.g., insufficient data).
 */
export function calculateBollingerBands(prices: number[], period: number = 20, stdDevMultiplier: number = 2): BollingerBands {
  if (prices.length < period) {
    return { upperBand: null, middleBand: null, lowerBand: null };
  }

  // Calculate for the most recent data point
  const currentPricesForSMA = prices.slice(prices.length - period);
  const middleBand = calculateSMA(currentPricesForSMA, period);

  if (middleBand === null) {
    return { upperBand: null, middleBand: null, lowerBand: null };
  }
  
  // Standard deviation uses prices up to the point for which SMA was calculated
  const stdDev = calculateStandardDeviation(currentPricesForSMA, period, middleBand);

  if (stdDev === null) {
    return { upperBand: null, middleBand: middleBand, lowerBand: null };
  }

  const upperBand = middleBand + (stdDev * stdDevMultiplier);
  const lowerBand = middleBand - (stdDev * stdDevMultiplier);

  return {
    upperBand: parseFloat(upperBand.toFixed(2)),
    middleBand: parseFloat(middleBand.toFixed(2)),
    lowerBand: parseFloat(lowerBand.toFixed(2)),
  };
}
