"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = "student" | "professional" | "freelancer";

interface UserContextType {
  role: UserRole | null;
  setRole: (role: UserRole) => void;
  user: { name: string, email: string } | null;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<UserRole | null>(null);
  const [user] = useState({ name: "Alex Doe", email: "alex.doe@example.com" });

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
  };

  return (
    <UserContext.Provider value={{ role, setRole, user }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
