"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { stockChartData } from "@/lib/data";

export default function MarketAnalysisPage() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const marketData = [
    { date: "Jan", "S&P 500": 4800, "NASDAQ": 15000 },
    { date: "Feb", "S&P 500": 4950, "NASDAQ": 15500 },
    { date: "Mar", "S&P 500": 5000, "NASDAQ": 15700 },
    { date: "Apr", "S&P 500": 5100, "NASDAQ": 16000 },
    { date: "May", "S_P 500": 5250, "NASDAQ": 16500 },
    { date: "Jun", "S&P 500": 5200, "NASDAQ": 16300 },
    { date: "Jul", "S&P 500": 5300, "NASDAQ": 16800 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Stock Market Trend Analysis</h1>
        <p className="text-muted-foreground">
          Track major market indices and analyze their performance.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Market Performance</CardTitle>
          <CardDescription>S&P 500 vs. NASDAQ over the last 7 months.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={marketData}>
              <defs>
                <linearGradient id="colorSP500" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorNASDAQ" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" stroke="#888888" fontSize={12} tickLine={false} axisLine={false}/>
              <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => value.toLocaleString()}/>
              <Tooltip 
                  contentStyle={{ 
                      backgroundColor: 'hsl(var(--background))',
                      borderColor: 'hsl(var(--border))'
                  }}
                  formatter={(value, name) => [value.toLocaleString(), name]}
              />
              <Area type="monotone" dataKey="S&P 500" stroke="hsl(var(--chart-1))" fillOpacity={1} fill="url(#colorSP500)" />
              <Area type="monotone" dataKey="NASDAQ" stroke="hsl(var(--chart-2))" fillOpacity={1} fill="url(#colorNASDAQ)" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
