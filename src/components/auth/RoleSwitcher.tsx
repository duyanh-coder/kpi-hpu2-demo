"use client";

import { useAuth } from "@/providers/auth-provider";
import { roles } from "@/data/common/roles";
import type { RoleCode } from "@/types/role";

export default function RoleSwitcher() {
  const { role, setRole } = useAuth();

  return (
    <label className="role-switcher">
      <span>Vai trò đang xem:</span>
      <select value={role} onChange={(e) => setRole(e.target.value as RoleCode)}>
        {roles.map((item) => (
          <option key={item.code} value={item.code}>{item.name}</option>
        ))}
      </select>
    </label>
  );
}
