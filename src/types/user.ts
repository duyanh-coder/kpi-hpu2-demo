import type { RoleCode } from "./role";

export interface User {
  id: string;
  organizationId: string;
  fullName: string;
  position: string;
  unitName: string;
  avatar?: string;
  role: RoleCode;
}
