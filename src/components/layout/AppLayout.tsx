"use client";

import { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function AppLayout({ children }: { children: ReactNode }) {
  const menuId = "mobile-menu-toggle";

  return (
    <div className="app-shell">
      {/* Native CSS toggle: works without React click state */}
      <input
        id={menuId}
        type="checkbox"
        className="mobile-menu-toggle"
        aria-hidden="true"
      />

      <Sidebar />

      {/* Label toggles the checkbox off when tapping outside */}
      <label
        htmlFor={menuId}
        className="mobile-menu-backdrop"
        aria-label="Đóng menu"
      />

      <div className="app-main">
        <Header menuId={menuId} />
        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}
