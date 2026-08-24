"use client";

import { usePathname } from "next/navigation";
import AppLayout from "@/components/layout/AppLayout";
import { NAVIGATION } from "@/config/navigation";

export default function PlaceholderPage() {
  const pathname = usePathname();
  const current = NAVIGATION
    .flatMap((item) => item.children || [])
    .filter((item) => pathname === item.href || pathname.startsWith(`${item.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0];

  const title = current?.label || "Chức năng đang xây dựng";

  return (
    <AppLayout>
      <section className="page-intro">
        <div>
          <h2>{title}</h2>
          <p>Chức năng được giữ trong cấu trúc menu kế thừa từ source KPI cũ và sẽ tiếp tục được hoàn thiện theo luồng nghiệp vụ HPU2.</p>
        </div>
      </section>
      <section className="panel placeholder-panel">
        <div className="placeholder-icon">◌</div>
        <h3>{title}</h3>
        <p>Prototype hiện đã giữ đúng vị trí chức năng trong kiến trúc menu. Bước tiếp theo sẽ triển khai dữ liệu và nghiệp vụ khi đến nhóm chức năng này.</p>
      </section>
    </AppLayout>
  );
}
