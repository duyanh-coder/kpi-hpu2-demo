"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { User } from "@/types/user";
import type { RoleCode } from "@/types/role";
import { users } from "@/data/common/users";

type AuthContextValue = {
  currentUser: User | null;
  role: RoleCode;
  setRole: (role: RoleCode) => void;
  loginAs: (role: RoleCode) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "hpu2-demo-role";

function getUserByRole(role: RoleCode) {
  if (role === "GUEST") return null;
  return users.find((user) => user.role === role) ?? null;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<RoleCode>("LEADER");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as RoleCode | null;
    if (saved) setRoleState(saved);
  }, []);

  const setRole = (nextRole: RoleCode) => {
    setRoleState(nextRole);
    localStorage.setItem(STORAGE_KEY, nextRole);
  };

  const value = useMemo(() => ({
    role,
    currentUser: getUserByRole(role),
    setRole,
    loginAs: setRole,
    logout: () => setRole("GUEST"),
  }), [role]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
