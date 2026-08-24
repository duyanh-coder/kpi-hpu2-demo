"use client";

import { roles } from "@/data/common/roles";
import { useAuth } from "@/providers/auth-provider";
import type { RoleCode } from "@/types/role";

export default function DemoLogin() {
  const { loginAs } = useAuth();

  return (
    <div className="demo-login-grid">
      {roles.filter((role) => role.code !== "GUEST").map((role) => (
        <button key={role.code} className="demo-role-card" onClick={() => loginAs(role.code as RoleCode)}>
          <strong>{role.name}</strong>
          <span>{role.description}</span>
        </button>
      ))}
    </div>
  );
}
