"use client"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { BookOpen, DollarSign, PiggyBank, School } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SummaryCard } from "./summary-card";
import { studentSavingsData } from "@/lib/data";

export function StudentDashboard() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <SummaryCard
          title="Net Worth"
          value="$1,250.75"
          icon={DollarSign}
          details="+10.2% from last month"
        />
        <SummaryCard
          title="Scholarships"
          value="$5,000"
          icon={School}
          details="2 active grants"
        />
        <SummaryCard
          title="Monthly Savings"
          value="$120.50"
          icon={PiggyBank}
          details="On track for goals"
        />
        <SummaryCard
          title="Courses"
          value="4"
          icon={BookOpen}
          details="Current semester"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Savings Progress</CardTitle>
          <CardDescription>Your savings activity over the last 6 months.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={studentSavingsData}>
              <XAxis
                dataKey="month"
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${value}`}
              />
              <Bar dataKey="saved" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
