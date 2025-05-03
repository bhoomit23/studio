"use client"

import type { PredictionResult } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Bot } from 'lucide-react';

interface StockPredictionProps {
  prediction: PredictionResult | null;
  isLoading: boolean;
  className?: string;
}

export function StockPrediction({ prediction, isLoading, className }: StockPredictionProps) {
  return (
    <Card className={cn("shadow-md", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="text-primary" />
          AI Price Prediction (Next 2 Months)
        </CardTitle>
        <CardDescription>
          {prediction ? `Forecast for ${prediction.symbol}` : 'AI-powered stock price forecast.'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-[80%]" />
            <Skeleton className="h-4 w-[60%]" />
          </div>
        ) : prediction ? (
          <p className="text-sm text-foreground">{prediction.prediction}</p>
        ) : (
          <p className="text-sm text-muted-foreground">No prediction available.</p>
        )}
      </CardContent>
    </Card>
  );
}

// Helper needed for cn function in Card className
import { cn } from "@/lib/utils";
