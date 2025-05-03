"use client"

import type { StockInfo } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Bell } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from 'date-fns';

interface StockAlertsProps {
  alerts: StockInfo[];
  isLoading: boolean;
  className?: string;
}

export function StockAlerts({ alerts, isLoading, className }: StockAlertsProps) {
  const significantChangeThreshold = 50; // Example: Alert if volume change > 50%

  const significantAlerts = alerts.filter(
    alert => alert.volumeChangePercent && Math.abs(alert.volumeChangePercent) > significantChangeThreshold
  );

  return (
    <Card className={cn("shadow-md", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="text-primary" />
          Volume Change Alerts
        </CardTitle>
        <CardDescription>Notifications for significant stock volume changes.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[200px] pr-4">
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : significantAlerts.length > 0 ? (
            <ul className="space-y-3">
              {significantAlerts.map((alert) => (
                <li key={alert.symbol} className="flex items-center justify-between p-2 rounded-md border bg-card hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                     <AlertTriangle className={cn(
                       "h-5 w-5",
                       alert.volumeChangePercent && alert.volumeChangePercent > 0 ? "text-green-600" : "text-red-600"
                     )} />
                    <div>
                      <p className="font-medium text-sm">{alert.symbol} ({alert.name})</p>
                      <p className="text-xs text-muted-foreground">
                        {alert.timestamp ? formatDistanceToNow(alert.timestamp, { addSuffix: true }) : 'Just now'}
                      </p>
                    </div>
                  </div>
                   {alert.volumeChangePercent !== undefined && (
                     <Badge variant={alert.volumeChangePercent > 0 ? "default" : "destructive"} className={cn(
                       alert.volumeChangePercent > 0 ? "bg-green-100 text-green-800 border-green-300" : "bg-red-100 text-red-800 border-red-300"
                     )}>
                       {alert.volumeChangePercent > 0 ? '+' : ''}{alert.volumeChangePercent.toFixed(1)}%
                     </Badge>
                   )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">No significant volume changes detected recently.</p>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

// Helper needed for cn function in Card className
import { cn } from "@/lib/utils";
