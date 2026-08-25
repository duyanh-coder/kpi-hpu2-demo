"use client";
import {useState} from "react"; import {useRouter, useSearchParams} from "next/navigation";
import AppLayout from "@/components/layout/AppLayout";
import {HPU2_KPIS} from "@/data/organizations/hpu2/kpis";
import {MOCK_UNITS} from "@/data/common/setup";
import {HPU2_ANNUAL_WORK_PLAN_2026_2027} from "@/data/organizations/hpu2/annual-work-plan";
import BackNavigation from "@/components/navigation/BackNavigation";

export default function DangKyMoi(){
 const router=useRouter();
 const params=useSearchParams();
 const planId=params.get("planId"); const [type,setType]=useState("KPI"); const [kpi,setKpi]=useState(""); const [message,setMessage]=useState("");
 return <AppLayout>
 <section className="page-intro theme-dang-ky"><div><h2>Tạo đăng ký mới</h2><p>Đăng ký chỉ tiêu KPI hoặc nhiệm vụ và gửi hồ sơ để xem xét, phê duyệt.</p></div><BackNavigation fallbackHref="/dang-ky" label="Quay lại đăng ký" /></section>
 {planId && (() => { const plan = HPU2_ANNUAL_WORK_PLAN_2026_2027.find(x=>x.id===planId); return plan ? <div className="workflow-context"><b>Liên kết kế hoạch năm</b><span>#{plan.no} · {plan.title}</span><small>KPI: {plan.kpiCodes.join(", ") || "Chưa gắn KPI trực tiếp"}</small></div> : null; })()}

 <form className="registration-form" onSubmit={e=>{e.preventDefault();setMessage("Đăng ký đã được tạo ở chế độ Mock Data và chuyển sang trạng thái Chờ phê duyệt.");}}>
 <section className="panel form-section"><div className="form-section-title"><span className="form-step">01</span><div><h3>Thông tin đăng ký</h3><p>Xác định loại đăng ký và chỉ tiêu liên quan.</p></div></div>
 <div className="form-grid"><label className="form-field"><span>Loại đăng ký *</span><select value={type} onChange={e=>setType(e.target.value)}><option value="KPI">Đăng ký KPI</option><option value="NHIEM_VU">Đăng ký nhiệm vụ</option></select></label>
 <label className="form-field"><span>Chỉ tiêu KPI liên quan *</span><select required value={kpi} onChange={e=>setKpi(e.target.value)}><option value="">-- Chọn KPI --</option>{HPU2_KPIS.map(x=><option key={x.id} value={x.code}>{x.code} – {x.name}</option>)}</select></label>
 <label className="form-field form-field-full"><span>Nội dung đăng ký *</span><input required placeholder={type==="KPI"?"Nhập nội dung chỉ tiêu đăng ký...":"Nhập nhiệm vụ đăng ký..."}/></label></div></section>
 <section className="panel form-section"><div className="form-section-title"><span className="form-step">02</span><div><h3>Mục tiêu và cam kết</h3><p>Khai báo mức mục tiêu, kết quả đầu ra và thời hạn thực hiện.</p></div></div>
 <div className="form-grid"><label className="form-field"><span>Mục tiêu / mức đăng ký *</span><input required placeholder="Ví dụ: ≥ 90%"/></label><label className="form-field"><span>Hạn hoàn thành *</span><input required type="date" defaultValue="2027-05-31"/></label><label className="form-field form-field-full"><span>Kết quả đầu ra / mô tả</span><textarea rows={4} placeholder="Mô tả sản phẩm đầu ra, cách thức thực hiện hoặc căn cứ đăng ký..."/></label></div></section>
 <section className="panel form-section"><div className="form-section-title"><span className="form-step">03</span><div><h3>Đơn vị và hồ sơ</h3><p>Xác định đơn vị đăng ký và minh chứng/căn cứ kèm theo.</p></div></div>
 <div className="form-grid"><label className="form-field"><span>Đơn vị đăng ký *</span><select required><option value="">-- Chọn đơn vị --</option>{MOCK_UNITS.filter(x=>x.id!=="hpu2").map(x=><option key={x.id}>{x.name}</option>)}</select></label><label className="form-field"><span>Người đại diện đăng ký</span><input placeholder="Người phụ trách / đại diện đơn vị"/></label><label className="form-field form-field-full"><span>Minh chứng / tài liệu đính kèm</span><div className="mock-upload">📎 Chọn hoặc kéo thả tài liệu vào đây <small>Prototype: hiển thị Mock Upload</small></div></label></div></section>
 {message&&<div className="task-form-message">{message}</div>}<div className="task-form-actions"><button type="button" className="btn btn-secondary" onClick={()=>router.push("/dang-ky")}>Lưu nháp</button><button className="btn btn-primary" type="submit">Gửi đăng ký</button></div>
 </form></AppLayout>
}
