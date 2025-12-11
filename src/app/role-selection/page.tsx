"use client";

import { useRouter } from "next/navigation";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useUser, UserRole } from "@/context/user-context";
import { GraduationCap, Briefcase, Laptop, CheckCircle2 } from "lucide-react";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/icons/logo";

const roles = [
  {
    name: "Student" as UserRole,
    icon: GraduationCap,
    description: "For those in academia, track scholarships and manage savings.",
  },
  {
    name: "Professional" as UserRole,
    icon: Briefcase,
    description: "For the 9-to-5ers, with salary and tax planning tools.",
  },
  {
    name: "Freelancer" as UserRole,
    icon: Laptop,
    description: "For self-employed individuals, manage client payments and income.",
  },
];

export default function RoleSelectionPage() {
  const router = useRouter();
  const { setRole } = useUser();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
  };

  const handleContinue = () => {
    if (selectedRole) {
      setRole(selectedRole);
      router.push("/dashboard");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mb-8 text-center">
        <div className="mb-4 flex justify-center">
          <Logo className="h-12 w-12 text-primary" />
        </div>
        <h1 className="text-3xl font-bold">Choose Your Profile</h1>
        <p className="text-muted-foreground">This helps us personalize your experience.</p>
      </div>

      <div className="grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
        {roles.map((role) => (
          <Card
            key={role.name}
            onClick={() => handleRoleSelect(role.name)}
            className={cn(
              "cursor-pointer transition-all hover:shadow-primary/20 hover:shadow-lg",
              selectedRole === role.name ? "ring-2 ring-primary" : "ring-1 ring-border"
            )}
          >
            <CardHeader className="relative items-center text-center">
              {selectedRole === role.name && (
                <CheckCircle2 className="absolute right-4 top-4 h-5 w-5 text-primary" />
              )}
              <role.icon className="mb-4 h-12 w-12 text-primary" />
              <CardTitle>{role.name}</CardTitle>
              <CardDescription>{role.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Button
        onClick={handleContinue}
        disabled={!selectedRole}
        className="mt-8 w-full max-w-xs"
        size="lg"
      >
        Continue
      </Button>
    </div>
  );
}
