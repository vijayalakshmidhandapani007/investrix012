"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { summarizeFinancialActivity, type SummarizeFinancialActivityOutput } from "@/ai/flows/ai-summarize-financial-activity";
import { Sparkles, Loader2, Lightbulb, TrendingUp, CircleCheck } from "lucide-react";

export default function InsightsPage() {
  const [financialData, setFinancialData] = useState("");
  const [result, setResult] = useState<SummarizeFinancialActivityOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await summarizeFinancialActivity({
        financialData,
        period: "last month",
      });
      setResult(response);
    } catch (err) {
      setError("Failed to generate insights. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Sparkles className="h-8 w-8 text-primary" />
          AI Financial Insights
        </h1>
        <p className="text-muted-foreground">
          Get personalized, actionable recommendations based on your financial activity.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Analyze Your Spending</CardTitle>
          <CardDescription>
            Paste your financial data (e.g., from a CSV or bank statement) to get an AI-powered summary.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid w-full gap-1.5">
              <Label htmlFor="financial-data">Financial Data</Label>
              <Textarea
                placeholder="Date, Description, Amount, Category..."
                id="financial-data"
                value={financialData}
                onChange={(e) => setFinancialData(e.target.value)}
                rows={10}
              />
            </div>
            <Button type="submit" disabled={loading || !financialData}>
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Generate Insights
            </Button>
          </form>
        </CardContent>
      </Card>
      
      {loading && (
        <div className="flex justify-center items-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4 text-muted-foreground">AI is analyzing your data...</p>
        </div>
      )}

      {error && (
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive">Error</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
        </Card>
      )}

      {result && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Lightbulb className="text-primary"/> Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{result.summary}</p>
            </CardContent>
          </Card>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><TrendingUp className="text-primary"/> Key Spending Patterns & Trends</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                  <p className="font-semibold">Patterns:</p>
                  <p className="text-muted-foreground">{result.keySpendingPatterns}</p>
                  <p className="font-semibold">Trends:</p>
                  <p className="text-muted-foreground">{result.trends}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><CircleCheck className="text-primary"/> Actionable Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{result.recommendations}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
