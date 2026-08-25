"use client";
import Link from "next/link";
import {useMemo,useState} from "react";
import AppLayout from "@/components/layout/AppLayout";
import {registrations,RegistrationStatus} from "@/data/organizations/hpu2/registrations";
import {HPU2_KPIS} from "@/data/organizations/hpu2/kpis";

const labels:Record<RegistrationStatus,string>={DRAFT:"Nháp",SUBMITTED:"Chờ phê duyệt",APPROVED:"Đã phê duyệt",REJECTED:"Yêu cầu điều chỉnh"};

export default function DangKyPage(){
 const [q,setQ]=useState(""); const [status,setStatus]=useState<"ALL"|RegistrationStatus>("ALL");
 const rows=useMemo(()=>registrations.filter(x=>(status==="ALL"||x.status===status)&&(`${x.code} ${x.title} ${x.kpiCode} ${x.unitName}`).toLowerCase().includes(q.toLowerCase())),[q,status]);
 const count=(s:RegistrationStatus)=>registrations.filter(x=>x.status===s).length;
 return <AppLayout>
  <section className="page-intro theme-dang-ky"><div><h2>Đăng ký KPI / Nhiệm vụ</h2><p>Đơn vị chủ động đăng ký chỉ tiêu hoặc nhiệm vụ thực hiện, gửi cấp có thẩm quyền xem xét và phê duyệt.</p></div><Link className="btn btn-primary" href="/dang-ky/moi">+ Tạo đăng ký</Link></section>
  <section className="registration-summary theme-dang-ky">
   <article><span>Tổng đăng ký</span><strong>{registrations.length}</strong></article>
   <article><span>Chờ phê duyệt</span><strong>{count("SUBMITTED")}</strong></article>
   <article><span>Đã phê duyệt</span><strong>{count("APPROVED")}</strong></article>
   <article><span>Cần điều chỉnh</span><strong>{count("REJECTED")}</strong></article>
  </section>
  <section className="panel registration-panel theme-dang-ky">
   <div className="registration-toolbar"><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Tìm mã đăng ký, nội dung, KPI hoặc đơn vị..."/>
   <select value={status} onChange={e=>setStatus(e.target.value as "ALL"|RegistrationStatus)}><option value="ALL">Tất cả trạng thái</option>{Object.entries(labels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></div>
   <div className="registration-table-wrap"><table className="registration-table"><thead><tr><th>Mã</th><th>Nội dung đăng ký</th><th>KPI liên quan</th><th>Đơn vị đăng ký</th><th>Mục tiêu cam kết</th><th>Hạn</th><th>Trạng thái</th></tr></thead>
   <tbody>{rows.map(r=>{const k=HPU2_KPIS.find(x=>x.code===r.kpiCode);return <tr key={r.id}><td><b>{r.code}</b><span>{r.type==="KPI"?"Đăng ký KPI":"Đăng ký nhiệm vụ"}</span></td><td><strong>{r.title}</strong><span>Phụ trách: {r.ownerName}</span></td><td><b>{r.kpiCode}</b><span>{k?.name}</span></td><td>{r.unitName}</td><td>{r.target}</td><td>{new Intl.DateTimeFormat("vi-VN").format(new Date(r.deadline+"T00:00:00"))}</td><td><em className={`registration-status status-${r.status.toLowerCase()}`}>{labels[r.status]}</em></td></tr>})}</tbody></table></div>
  </section>
 </AppLayout>
}
