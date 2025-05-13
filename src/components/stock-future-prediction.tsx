
"use client"

import type { StockFutureChangePrediction as StockFuturePredictionResult } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Zap } from 'lucide-react'; // Using Zap icon for future prediction
import { cn } from "@/lib/utils";

interface StockFuturePredictionProps {
  symbol: string | null;
  prediction: StockFuturePredictionResult | null;
  isLoading: boolean;
  className?: string;
}

export function StockFuturePrediction({ symbol, prediction, isLoading, className }: StockFuturePredictionProps) {
  const getDirectionColor = (direction?: string) => {
    if (direction === 'Likely Increase') return 'text-green-600';
    if (direction === 'Likely Decrease') return 'text-red-600';
    return 'text-muted-foreground';
  }

  return (
    <Card className={cn("shadow-md", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="text-primary" />
          Stock Future Outlook (2 Months)
        </CardTitle>
        <CardDescription>
          {isLoading ? 'Analyzing future trends...' : 
           symbol ? `AI-powered outlook for ${symbol.replace('.NS', '')}.` : 'Search a stock to get its future outlook.'
          }
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-[50%]" />
            <Skeleton className="h-4 w-[80%]" />
            <Skeleton className="h-4 w-[70%]" />
          </div>
        ) : prediction ? (
          <div>
            <p className={`text-lg font-semibold ${getDirectionColor(prediction.direction)}`}>
              {prediction.direction}
            </p>
            <p className="text-sm text-foreground mt-1 leading-relaxed">{prediction.rationale}</p>
          </div>
        ) : symbol ? (
          <p className="text-sm text-muted-foreground">Click "Predict Outlook" to see the future price direction.</p>
        ) : (
          <p className="text-sm text-muted-foreground">Search for a stock and click "Predict Outlook".</p>
        )}
      </CardContent>
    </Card>
  );
}
