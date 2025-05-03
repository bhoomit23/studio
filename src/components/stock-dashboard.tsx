"use client"

import React, { useState, useEffect, useCallback } from 'react';
import type { StockInfo, HistoricalStockData, PredictionResult } from '@/types';
import { StockChart } from '@/components/stock-chart';
import { StockPrediction } from '@/components/stock-prediction';
import { StockAlerts } from '@/components/stock-alerts';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { predictStockPrice } from '@/ai/flows/predict-stock-price';
import { getStockData } from '@/services/money-control'; // Using MoneyControl for real-time price
import { getStockVolume } from '@/services/nse'; // Using NSE for volume
import { getHistoricalStockData as fetchHistoricalData } from '@/services/trading-view'; // Using TradingView for historical data

// Add Ola Electric once listed and API supports it
const defaultStocks = ['ADANIGREEN.NS', 'TATAMOTORS.NS']; // Using Yahoo Finance compatible tickers

// Mock function for getting stock name - replace with actual API call if available
const getStockName = async (symbol: string): Promise<string> => {
    const names: Record<string, string> = {
        'ADANIGREEN.NS': 'Adani Green Energy',
        'TATAMOTORS.NS': 'Tata Motors',
        // Add more mappings as needed
    };
    return names[symbol] || symbol; // Fallback to symbol if name not found
};


export function StockDashboard() {
  const [selectedStockSymbol, setSelectedStockSymbol] = useState<string>(defaultStocks[0]);
  const [stockInfo, setStockInfo] = useState<StockInfo | null>(null);
  const [historicalData, setHistoricalData] = useState<HistoricalStockData[]>([]);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [alerts, setAlerts] = useState<StockInfo[]>([]);
  const [isLoadingInfo, setIsLoadingInfo] = useState(false);
  const [isLoadingChart, setIsLoadingChart] = useState(false);
  const [isLoadingPrediction, setIsLoadingPrediction] = useState(false);
  const [isLoadingAlerts, setIsLoadingAlerts] = useState(false);
  const { toast } = useToast();

  const fetchStockDetails = useCallback(async (symbol: string) => {
    setIsLoadingInfo(true);
    setIsLoadingChart(true);
    setIsLoadingPrediction(true);

    try {
      // Fetch real-time price, volume, and name concurrently
      const [priceData, volumeData, name, historical] = await Promise.all([
        getStockData(symbol),
        getStockVolume(symbol),
        getStockName(symbol),
        fetchHistoricalData(symbol, new Date(Date.now() - 365 * 2 * 24 * 60 * 60 * 1000), new Date()), // Fetch 2 years historical data
        predictStockPrice({ symbol })
      ]);

      setStockInfo({
        symbol: symbol,
        name: name,
        price: priceData.price,
        volume: volumeData.volume,
        timestamp: priceData.timestamp, // Use price timestamp as reference
      });

      const formattedHistoricalData = historical.map(d => ({
          date: d.date.toISOString().split('T')[0], // Format date as YYYY-MM-DD string
          price: d.close, // Use closing price for the chart
      }));
      setHistoricalData(formattedHistoricalData);

       // Trigger AI Prediction
      const predictionResult = await predictStockPrice({ symbol });
      setPrediction(predictionResult);


    } catch (error) {
      console.error("Error fetching stock details:", error);
      toast({
        title: "Error",
        description: `Failed to fetch data for ${symbol}. Please try again.`,
        variant: "destructive",
      });
      setStockInfo(null);
      setHistoricalData([]);
      setPrediction(null);
    } finally {
      setIsLoadingInfo(false);
      setIsLoadingChart(false);
      setIsLoadingPrediction(false);
    }
  }, [toast]);


  const checkVolumeAlerts = useCallback(async () => {
     setIsLoadingAlerts(true);
     let currentAlerts: StockInfo[] = [];
     let previousVolumes: Record<string, { volume: number | null, timestamp: Date | null }> = {}; // Store previous volume to calculate change

     try {
         // Simulate fetching previous volumes if not stored (in a real app, use state or storage)
         // For demo, we'll just fetch current and compare with a static baseline or previous fetch if available
         const alertPromises = defaultStocks.map(async (symbol) => {
             try {
                 const [volumeData, name] = await Promise.all([
                     getStockVolume(symbol),
                     getStockName(symbol)
                 ]);

                 const previousData = previousVolumes[symbol] || { volume: null, timestamp: null };
                 let volumeChangePercent: number | undefined = undefined;

                 // Calculate percentage change if previous volume exists and is different
                 if (previousData.volume !== null && volumeData.volume !== null && previousData.volume !== 0 && previousData.volume !== volumeData.volume) {
                      volumeChangePercent = ((volumeData.volume - previousData.volume) / previousData.volume) * 100;
                  }


                 // Update previous volume cache
                 previousVolumes[symbol] = { volume: volumeData.volume, timestamp: volumeData.timestamp };

                 return {
                     symbol: symbol,
                     name: name,
                     price: null, // Not needed for alerts
                     volume: volumeData.volume,
                     timestamp: volumeData.timestamp,
                     volumeChangePercent: volumeChangePercent,
                 };
             } catch (error) {
                 console.error(`Error fetching volume for alert check (${symbol}):`, error);
                 return null; // Handle error for individual stock
             }
         });

         const results = await Promise.all(alertPromises);
         currentAlerts = results.filter((alert): alert is StockInfo => alert !== null); // Filter out nulls from failed fetches


          // Simple alert logic (replace with notification system)
          currentAlerts.forEach(alert => {
              if (alert.volumeChangePercent && Math.abs(alert.volumeChangePercent) > 50) { // Example threshold: 50% change
                  console.log(`ALERT: Significant volume change for ${alert.symbol}: ${alert.volumeChangePercent?.toFixed(1)}%`);
                   toast({
                       title: `Volume Alert: ${alert.symbol}`,
                       description: `Volume changed by ${alert.volumeChangePercent.toFixed(1)}%. Current Volume: ${alert.volume?.toLocaleString()}`,
                       variant: Math.abs(alert.volumeChangePercent) > 100 ? "destructive" : "default", // More significant alerts are destructive
                   });
              }
          });


         setAlerts(currentAlerts);

     } catch (error) {
         console.error("Error checking volume alerts:", error);
         toast({
             title: "Alerts Error",
             description: "Could not check volume alerts.",
             variant: "destructive",
         });
     } finally {
       setIsLoadingAlerts(false);
     }
 }, [toast]); // Added toast dependency


  useEffect(() => {
    fetchStockDetails(selectedStockSymbol);
  }, [selectedStockSymbol, fetchStockDetails]);

  useEffect(() => {
     checkVolumeAlerts(); // Initial check
     const intervalId = setInterval(checkVolumeAlerts, 60000 * 5); // Check every 5 minutes
     return () => clearInterval(intervalId); // Cleanup interval on component unmount
   }, [checkVolumeAlerts]);


  const handleStockChange = (value: string) => {
    setSelectedStockSymbol(value);
  };

  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8 space-y-6">
      <header className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <h1 className="text-3xl font-bold text-primary">StockVision Dashboard</h1>
         <div className="w-full md:w-auto">
           <Select onValueChange={handleStockChange} defaultValue={selectedStockSymbol}>
             <SelectTrigger className="w-full md:w-[200px] bg-card shadow-sm">
               <SelectValue placeholder="Select Stock" />
             </SelectTrigger>
             <SelectContent>
               {defaultStocks.map((symbol) => (
                 <SelectItem key={symbol} value={symbol}>
                   {symbol}
                 </SelectItem>
               ))}
             </SelectContent>
           </Select>
         </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart and Info Column */}
        <div className="lg:col-span-2 space-y-6">
           <Card className="shadow-md">
               <CardHeader>
                   <CardTitle className="text-2xl">
                       {isLoadingInfo ? <Skeleton className="h-8 w-48" /> : stockInfo?.name || selectedStockSymbol} ({selectedStockSymbol})
                   </CardTitle>
                   <CardDescription>
                        {isLoadingInfo ? <Skeleton className="h-4 w-64 mt-1" /> : `Last updated: ${stockInfo?.timestamp ? format(stockInfo.timestamp, 'PPpp') : 'N/A'}`}
                   </CardDescription>
               </CardHeader>
               <CardContent className="grid grid-cols-2 gap-4 text-sm">
                   <div>
                       <p className="text-muted-foreground">Price</p>
                       {isLoadingInfo ? <Skeleton className="h-6 w-20 mt-1" /> :
                           <p className="font-semibold text-lg text-primary">
                               {stockInfo?.price !== null ? `$${stockInfo?.price?.toFixed(2)}` : 'N/A'}
                           </p>
                       }
                   </div>
                   <div>
                       <p className="text-muted-foreground">Volume</p>
                       {isLoadingInfo ? <Skeleton className="h-6 w-24 mt-1" /> :
                           <p className="font-semibold text-lg">
                               {stockInfo?.volume !== null ? stockInfo?.volume?.toLocaleString() : 'N/A'}
                           </p>
                       }
                   </div>
               </CardContent>
           </Card>

          {isLoadingChart ? (
            <Card className="shadow-md">
              <CardHeader>
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-4 w-48 mt-1" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-[300px] w-full" />
              </CardContent>
            </Card>
          ) : (
            <StockChart symbol={selectedStockSymbol} data={historicalData} className="shadow-md"/>
          )}
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          <StockPrediction prediction={prediction} isLoading={isLoadingPrediction} className="shadow-md"/>
          <StockAlerts alerts={alerts} isLoading={isLoadingAlerts} className="shadow-md"/>
           {/* Placeholder for future components */}
           {/* <Card>
               <CardHeader><CardTitle>Other Info</CardTitle></CardHeader>
               <CardContent><p className="text-muted-foreground">Additional widgets can go here.</p></CardContent>
           </Card> */}
        </div>
      </div>
    </div>
  );
}


// Need format from date-fns
import { format } from 'date-fns';
