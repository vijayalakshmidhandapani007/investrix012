"use client";

import { useUser } from "@/context/user-context";
import { StudentDashboard } from "@/components/dashboard/student-dashboard";
import { ProfessionalDashboard } from "@/components/dashboard/professional-dashboard";
import { FreelancerDashboard } from "@/components/dashboard/freelancer-dashboard";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  const { role, user } = useUser();

  if (!role || !user) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
        </div>
        <Skeleton className="h-80" />
      </div>
    );
  }

  const renderDashboard = () => {
    switch (role) {
      case "student":
        return <StudentDashboard />;
      case "professional":
        return <ProfessionalDashboard />;
      case "freelancer":
        return <FreelancerDashboard />;
      default:
        return (
          <Card>
            <CardHeader>
              <CardTitle>Welcome!</CardTitle>
              <CardDescription>Please select a role to get started.</CardDescription>
              <Button asChild className="mt-4 w-fit">
                <Link href="/role-selection">Select Role</Link>
              </Button>
            </CardHeader>
          </Card>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Welcome back, {user.name.split(" ")[0]}!</h1>
        <p className="text-muted-foreground">Here is your financial overview.</p>
      </div>
      {renderDashboard()}
    </div>
  );
}
