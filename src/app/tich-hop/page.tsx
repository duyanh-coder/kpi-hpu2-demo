"use client";
import {useState} from "react";
import AppLayout from "@/components/layout/AppLayout";
import {INTEGRATION_SOURCES} from "@/data/organizations/hpu2/kpi-workflow";

export default function IntegrationPage(){const [message,setMessage]=useState("");return <AppLayout><section className="page-intro"><div><span className="eyebrow">INTEGRATION HUB</span><h2>Trạng thái tích hợp dữ liệu</h2><p>Các nguồn dữ liệu được mô phỏng để phục vụ Dashboard KPI và đối chiếu kết quả.</p></div><button className="btn btn-primary" onClick={()=>setMessage("Đã khởi chạy đồng bộ Mock Data.")}>Đồng bộ ngay</button></section>{message&&<div className="task-form-message">{message}</div>}<section className="integration-card-grid">{INTEGRATION_SOURCES.map(x=><article key={x.code}><div className="integration-icon">⇄</div><div><strong>{x.name}</strong><span>{x.status}</span><small>Lần đồng bộ: {x.synced}</small></div></article>)}</section></AppLayout>}
