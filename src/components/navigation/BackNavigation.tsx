"use client";

import Link from "next/link";

type BackNavigationProps = {
  fallbackHref: string;
  label?: string;
  className?: string;
};

/**
 * Native anchor navigation is intentionally used for the demo's logical
 * parent route. It avoids mobile touch/history inconsistencies.
 */
export default function BackNavigation({
  fallbackHref,
  label = "Quay lại",
  className = "",
}: BackNavigationProps) {
  return (
    <Link
      href={fallbackHref}
      className={`back-navigation ${className}`.trim()}
      aria-label={label}
      prefetch
    >
      <span aria-hidden="true">←</span>
      <span>{label}</span>
    </Link>
  );
}
