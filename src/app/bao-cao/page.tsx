"use client";
import AppLayout from "@/components/layout/AppLayout";
import { HPU2_KPIS } from "@/data/organizations/hpu2/kpis";

export default function BaoCaoPage(){
 const avg=Math.round(HPU2_KPIS.reduce((s,x)=>s+x.progress,0)/HPU2_KPIS.length);
 const risk=HPU2_KPIS.filter(x=>x.status==="AT_RISK").length;
 return <AppLayout><section className="page-intro"><div><span className="eyebrow">REPORTING & DASHBOARD</span><h2>Dashboard điểm KPI</h2><p>Hiển thị thực đo, tiến độ, cảnh báo và kết quả KPI toàn Trường.</p></div><button className="btn btn-primary">Xuất báo cáo</button></section>
 <section className="report-kpi-grid"><article><span>Tổng KPI Demo</span><strong>{HPU2_KPIS.length}</strong></article><article><span>Tiến độ bình quân</span><strong>{avg}%</strong></article><article><span>Có nguy cơ</span><strong>{risk}</strong></article><article><span>Đã hoàn thành</span><strong>{HPU2_KPIS.filter(x=>x.status==="COMPLETED").length}</strong></article></section>
 <section className="report-board">{["Quản trị","Cải cách hành chính","Tuyển sinh","Đào tạo","Khảo thí & ĐBCL","Quốc tế hóa","KHCN","ĐMST/EdTech","CĐS & Dữ liệu","Bình dân học vụ số","Giảng viên & Nhân lực","Hợp tác đa bên","Thi đua"].map((x,i)=><article key={x}><b>{String(i+1).padStart(2,"0")}</b><strong>{x}</strong><div className="report-bar"><i style={{width:`${55+(i*3)%40}%`}}/></div><span>{55+(i*3)%40}%</span></article>)}</section>
 </AppLayout>
}
