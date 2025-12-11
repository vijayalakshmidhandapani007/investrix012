"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { transactions } from "@/lib/data";
import { format } from "date-fns";

export default function IncomeExpensesPage() {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(amount);
    };

    const monthlyData = transactions.reduce((acc, curr) => {
        const month = format(new Date(curr.date), "MMM yyyy");
        if (!acc[month]) {
            acc[month] = { month, income: 0, expenses: 0 };
        }
        if (curr.type === 'income') {
            acc[month].income += curr.amount;
        } else {
            acc[month].expenses += Math.abs(curr.amount);
        }
        return acc;
    }, {} as Record<string, { month: string; income: number; expenses: number }>);

    const chartData = Object.values(monthlyData).reverse();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Income & Expenses</h1>
        <p className="text-muted-foreground">
          A visual breakdown of your cash flow over time.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Monthly Cash Flow</CardTitle>
          <CardDescription>
            Comparison of your total income and expenses per month.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false}/>
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => formatCurrency(value as number)} />
                <Tooltip
                    cursor={{ fill: 'hsl(var(--accent))' }}
                    formatter={(value) => formatCurrency(value as number)}
                     contentStyle={{ 
                        backgroundColor: 'hsl(var(--background))',
                        borderColor: 'hsl(var(--border))'
                    }}
                />
                <Legend />
                <Bar dataKey="income" fill="hsl(var(--chart-2))" name="Income" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="hsl(var(--chart-1))" name="Expenses" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
