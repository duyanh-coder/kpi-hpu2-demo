"use client";
import {useState} from "react";
import AppLayout from "@/components/layout/AppLayout";
import {PDCA_ITEMS} from "@/data/organizations/hpu2/kpi-workflow";

export default function CaiTienPage(){const [message,setMessage]=useState("");return <AppLayout><section className="page-intro"><div><span className="eyebrow">PDCA</span><h2>Phân tích nguyên nhân & Cải tiến</h2><p>Đối với KPI không đạt, đơn vị phân tích nguyên nhân, đề xuất giải pháp và điều chỉnh chu kỳ sau.</p></div><button className="btn btn-primary" onClick={()=>setMessage("Đã tạo kế hoạch hành động cải tiến Mock Data.")}>+ Tạo hành động</button></section>{message&&<div className="task-form-message">{message}</div>}<section className="panel pdca-panel"><table><thead><tr><th>KPI</th><th>Vấn đề</th><th>Nguyên nhân</th><th>Giải pháp</th><th>Chu kỳ sau</th><th>Trạng thái</th></tr></thead><tbody>{PDCA_ITEMS.map(x=><tr key={x.id}><td><b>{x.kpi}</b></td><td>{x.issue}</td><td>{x.rootCause}</td><td>{x.action}</td><td>{x.nextCycle}</td><td><span className="workflow-status ranking-status">{x.status}</span></td></tr>)}</tbody></table></section></AppLayout>}
