"use client"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Users, FileText, Banknote, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SummaryCard } from "./summary-card";
import { freelancerIncome } from "@/lib/data";

export function FreelancerDashboard() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <SummaryCard
          title="Net Worth"
          value="$45,890.12"
          icon={DollarSign}
          details="+12.3% from last month"
        />
        <SummaryCard
          title="Active Clients"
          value="4"
          icon={Users}
          details="2 new this month"
        />
        <SummaryCard
          title="Pending Invoices"
          value="$3,200"
          icon={FileText}
          details="3 invoices"
        />
        <SummaryCard
          title="Avg. Project Value"
          value="$2,100"
          icon={Banknote}
          details="Last 6 months"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Income from Clients</CardTitle>
          <CardDescription>Your income distribution from different clients this month.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={freelancerIncome} layout="vertical">
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="client"
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                width={80}
              />
              <Tooltip formatter={(value, name) => [`$${value}`, "Income"]} cursor={{ fill: 'hsl(var(--accent))' }}/>
              <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
