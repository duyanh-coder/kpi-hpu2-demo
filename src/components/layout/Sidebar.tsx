"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAVIGATION, type NavChild } from "@/config/navigation";
import { useAuth } from "@/providers/auth-provider";

function isRouteMatch(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Nếu các route có quan hệ cha/con như:
 * /muc-tieu
 * /muc-tieu/phoi-canh
 * thì chỉ item có href khớp sâu nhất mới được active.
 */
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

  const currentGroup = visibleGroups.find((item) =>
    item.children.some((child) => isRouteMatch(pathname, child.href))
  );

  const [expanded, setExpanded] = useState<string[]>(
    currentGroup ? [currentGroup.id] : []
  );

  const toggle = (id: string) => {
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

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
          const isExpanded = expanded.includes(item.id);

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
            <div className="nav-tree" key={item.id}>
              <button
                type="button"
                onClick={() => toggle(item.id)}
                className={`nav-item nav-parent ${active ? "active" : ""}`}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
                <span className="nav-chevron">{isExpanded ? "⌄" : "›"}</span>
              </button>

              {isExpanded && (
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
              )}
            </div>
          );
        })}
      </nav>

      <div className="sidebar-collapse">
        ← <span>Thu gọn</span>
      </div>
    </aside>
  );
}
