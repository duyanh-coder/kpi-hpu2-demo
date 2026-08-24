import Image from "next/image";
import Link from "next/link";
import { ORGANIZATION } from "@/config/organization";

export default function HomePage() {
  return (
    <main className="landing">
      <section className="landing-card">
        <Image src="/logo-hpu2.png" alt="Logo HPU2" width={100} height={100} className="landing-logo" priority />
        <div className="eyebrow">HỆ THỐNG DEMO</div>
        <h1>{ORGANIZATION.systemName}</h1>
        <h2>{ORGANIZATION.name}</h2>
        <p>Nền tảng hỗ trợ quản lý mục tiêu, giao việc, đăng ký, theo dõi tiến độ và đánh giá kết quả.</p>
        <div className="landing-actions"><Link href="/dashboard" className="btn btn-primary">Xem tổng quan</Link><Link href="/login" className="btn btn-outline">Đăng nhập Demo</Link></div>
      </section>
    </main>
  );
}
