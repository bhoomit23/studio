
"use client"

import * as React from 'react';
import type { StockInfo } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, BarChartHorizontal, Search } from 'lucide-react'; // Changed BarChartHorizontalDecrease to BarChartHorizontal
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { formatDistanceToNowStrict } from 'date-fns';
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface StockBollingerBandAlertsProps {
  alerts: StockInfo[];
  isLoading: boolean;
  className?: string;
}

export function StockBollingerBandAlerts({ alerts, isLoading, className }: StockBollingerBandAlertsProps) {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredAlerts = React.useMemo(() => {
    if (!searchTerm) {
      return alerts;
    }
    const lowerSearchTerm = searchTerm.toLowerCase();
    return alerts.filter(alert =>
      alert.symbol.toLowerCase().replace('.ns', '').includes(lowerSearchTerm) ||
      (alert.name && alert.name.toLowerCase().includes(lowerSearchTerm))
    );
  }, [alerts, searchTerm]);

  const renderAlertIcon = () => {
    // Icon indicating price is below lower band - potentially a buy signal or oversold condition
    return <BarChartHorizontal className="h-5 w-5 text-orange-500" />; // Changed BarChartHorizontalDecrease to BarChartHorizontal
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  return (
    <Card className={cn("shadow-md", className)}>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2">
          <BarChartHorizontal className="text-primary" /> {/* Changed BarChartHorizontalDecrease to BarChartHorizontal */}
          Bollinger Band Alerts (Below Lower)
        </CardTitle>
        <CardDescription>Stocks from monitored list currently trading below their lower Bollinger Band.</CardDescription>
        <div className="relative mt-2">
           <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
           <Input
             type="search"
             placeholder="Search alerts by symbol/name..."
             value={searchTerm}
             onChange={handleSearchChange}
             className="pl-8 w-full bg-card border shadow-sm"
             aria-label="Search Bollinger Band alerts"
           />
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[250px] pr-4">
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="p-3 rounded-md border space-y-2">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Skeleton className="h-5 w-5 rounded-full" />
                            <div>
                                <Skeleton className="h-4 w-20 mb-1" />
                                <Skeleton className="h-3 w-24" />
                            </div>
                        </div>
                        <Skeleton className="h-5 w-16" />
                    </div>
                     <Skeleton className="h-3 w-3/4" />
                     <Skeleton className="h-3 w-1/2" />
                </div>
              ))}
            </div>
          ) : filteredAlerts.length > 0 ? (
            <ul className="space-y-3">
              {filteredAlerts.map((alert) => (
                <li key={alert.symbol} className="p-3 rounded-md border bg-card hover:bg-muted/50 transition-colors">
                   <div className="flex items-center justify-between mb-1">
                       <TooltipProvider delayDuration={100}>
                          <Tooltip>
                              <TooltipTrigger asChild>
                                  <div className="flex items-center gap-3 cursor-help">
                                      {renderAlertIcon()}
                                      <div>
                                      <p className="font-medium text-sm">{alert.symbol.replace('.NS', '')}</p>
                                      <p className="text-xs text-muted-foreground">
                                          Price: ₹{alert.price?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) ?? 'N/A'}
                                      </p>
                                      </div>
                                  </div>
                              </TooltipTrigger>
                              <TooltipContent side="top" align="start" className="w-auto max-w-xs">
                                  <p className="font-semibold">{alert.name}</p>
                                  <p>Current Price: ₹{alert.price?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) ?? 'N/A'}</p>
                                  {alert.bollingerBands && (
                                    <>
                                      <p>Lower Band: ₹{alert.bollingerBands.lowerBand?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) ?? 'N/A'}</p>
                                      <p>Middle Band: ₹{alert.bollingerBands.middleBand?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) ?? 'N/A'}</p>
                                      <p>Upper Band: ₹{alert.bollingerBands.upperBand?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) ?? 'N/A'}</p>
                                    </>
                                  )}
                                  <p className="mt-1 text-xs text-muted-foreground">Volume: {alert.volume?.toLocaleString('en-IN') ?? 'N/A'}</p>
                                  <p className="text-xs text-muted-foreground">Last update: {alert.timestamp ? formatDistanceToNowStrict(alert.timestamp, { addSuffix: true }) : 'Recent'}</p>
                              </TooltipContent>
                          </Tooltip>
                       </TooltipProvider>
                        {alert.volumeChangePercent !== undefined && (
                            <Badge variant={alert.volumeChangePercent > 0 ? "default" : "destructive"} className={cn(alert.volumeChangePercent > 0 ? "bg-green-100 text-green-800 border-green-300" : "bg-red-100 text-red-800 border-red-300")}>
                                Vol: {alert.volumeChangePercent > 0 ? '+' : ''}{alert.volumeChangePercent.toFixed(1)}%
                            </Badge>
                        )}
                   </div>
                   {alert.bollingerBands && (
                     <p className="text-xs text-muted-foreground">
                        Currently trading <span className="font-semibold text-orange-600">below</span> lower BB (₹{alert.bollingerBands.lowerBand?.toFixed(2)})
                     </p>
                   )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center justify-center h-[200px] text-center">
              <AlertTriangle className="h-8 w-8 text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">
                {searchTerm
                  ? `No alerts found matching "${searchTerm}".`
                  : 'No stocks are currently below their lower Bollinger Band.'}
              </p>
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
