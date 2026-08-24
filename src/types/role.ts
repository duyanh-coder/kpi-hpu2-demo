export type RoleCode = "GUEST" | "ADMIN" | "LEADER" | "UNIT_MANAGER" | "STAFF";

export interface Role {
  id: string;
  code: RoleCode;
  name: string;
  description: string;
}
