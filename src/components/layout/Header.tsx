"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ORGANIZATION } from "@/config/organization";
import { useAuth } from "@/providers/auth-provider";
import RoleSwitcher from "@/components/auth/RoleSwitcher";

const TITLES: Record<string, string> = {
  "/dashboard": "Tổng quan",
  "/muc-tieu": "Mục tiêu",
  "/chi-tieu-kpi": "Bộ chỉ tiêu KPI",
  "/setup": "Thiết lập",
  "/define": "Mục tiêu & KPI",
  "/deploy": "Phân giao & Kế hoạch",
  "/execute": "Thực thi & Theo dõi",
  "/evaluation": "Đánh giá & Phê duyệt",
  "/reporting": "Báo cáo & Kết thúc",
  "/thiet-lap/don-vi": "Thiết lập đơn vị",
  "/thiet-lap/nguoi-dung": "Thiết lập người dùng",
  "/thiet-lap/vai-tro": "Vai trò & phân quyền",
  "/thiet-lap/danh-muc-kpi": "Danh mục KPI",
  "/thiet-lap/he-thong": "Cấu hình hệ thống",
  "/giao-viec": "Giao việc",
  "/dang-ky": "Đăng ký nhiệm vụ",
  "/danh-gia": "Đánh giá",
  "/danh-muc": "Danh mục",
  "/login": "Đăng nhập Demo",
};

export default function Header({ menuId = "mobile-menu-toggle" }: { menuId?: string }) {
  const pathname = usePathname();
  const { currentUser, logout } = useAuth();
  const title = TITLES[pathname] ?? ORGANIZATION.systemName;

  return (
    <header className="header">
      <div className="header-org">
        <label
          htmlFor={menuId}
          className="menu-button"
          aria-label="Mở hoặc đóng menu"
          title="Menu"
        >
          <span aria-hidden="true">☰</span>
        </label>

        <div>
          <div className="org-name">{ORGANIZATION.name.toUpperCase()}</div>
          <div className="org-slogan">Trách nhiệm - Sáng tạo - Phát triển</div>
        </div>
      </div>

      <div className="header-actions">
        <RoleSwitcher />
        <div className="notification">♧<b>3</b></div>
        {currentUser ? (
          <div className="user-summary">
            <div className="avatar">{currentUser.fullName.split(" ").slice(-1)[0].slice(0, 1)}</div>
            <div className="user-text">
              <strong>{currentUser.fullName}</strong>
              <span>{currentUser.position}</span>
            </div>
            <button className="logout-link" onClick={logout}>⌄</button>
          </div>
        ) : (
          <Link href="/login" className="btn btn-primary">Đăng nhập</Link>
        )}
      </div>
    </header>
  );
}
