"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION, type NavChild } from "@/config/navigation";
import { useAuth } from "@/providers/auth-provider";

function isRouteMatch(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function getActiveChildId(pathname: string, children: NavChild[]) {
  return children
    .filter((child) => isRouteMatch(pathname, child.href))
    .sort((a, b) => b.href.length - a.href.length)[0]?.id ?? null;
}

export default function Sidebar() {
  const pathname = usePathname();
  const { role } = useAuth();

  const visibleGroups = NAVIGATION.map((item) => ({
    ...item,
    children: (item.children || []).filter(
      (child) => !child.roles || child.roles.includes(role)
    ),
  }));

  return (
    <aside className="sidebar">
      <div className="brand">
        <Image
          src="/logo-hpu2.png"
          alt="HPU2"
          width={94}
          height={94}
          className="brand-logo"
          priority
        />
        <div className="brand-system">
          HỆ THỐNG QUẢN LÝ<br />
          CÔNG VIỆC & ĐÁNH GIÁ KPI
        </div>
      </div>

      <nav className="sidebar-nav source-style-nav">
        {visibleGroups.map((item) => {
          const hasChildren = item.children.length > 0;
          const activeChildId = getActiveChildId(pathname, item.children);
          const active = pathname === item.href || activeChildId !== null;

          if (!hasChildren) {
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`nav-item ${active ? "active" : ""}`}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          }

          return (
            <details
              key={item.id}
              className={`nav-tree ${active ? "is-active" : ""}`}
              open={active}
            >
              <summary className={`nav-item nav-parent ${active ? "active" : ""}`}>
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
                <span className="nav-chevron" aria-hidden="true">⌄</span>
              </summary>

              <div className="nav-children">
                {item.children.map((child) => {
                  const childActive = child.id === activeChildId;

                  return (
                    <Link
                      key={child.id}
                      href={child.href}
                      className={`nav-child ${childActive ? "active" : ""}`}
                    >
                      {child.label}
                    </Link>
                  );
                })}
              </div>
            </details>
          );
        })}
      </nav>

      <div className="sidebar-collapse">
        ← <span>Thu gọn</span>
      </div>
    </aside>
  );
}
