"use client"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Briefcase, Landmark, Percent, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SummaryCard } from "./summary-card";
import { professionalBreakdown } from "@/lib/data";

export function ProfessionalDashboard() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <SummaryCard
          title="Net Worth"
          value="$87,543.21"
          icon={DollarSign}
          details="+5.1% from last month"
        />
        <SummaryCard
          title="Monthly Salary"
          value="$6,500"
          icon={Briefcase}
          details="After taxes"
        />
        <SummaryCard
          title="Estimated Taxes"
          value="$1,800"
          icon={Landmark}
          details="24% effective rate"
        />
        <SummaryCard
          title="Savings Rate"
          value="18%"
          icon={Percent}
          details="Above average"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Income Breakdown</CardTitle>
          <CardDescription>Your gross monthly income sources.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={professionalBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                dataKey="value"
                nameKey="name"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {professionalBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip formatter={(value, name) => [`$${value}`, name]} />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
