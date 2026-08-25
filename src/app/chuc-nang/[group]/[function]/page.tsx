"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import BackNavigation from "@/components/navigation/BackNavigation";
import { HPU2_FUNCTION_GROUPS } from "@/data/organizations/hpu2/function-catalog";
import { HPU2_KPIS, KPI_CATEGORIES } from "@/data/organizations/hpu2/kpis";
import { HPU2_ANNUAL_WORK_PLAN_2026_2027 } from "@/data/organizations/hpu2/annual-work-plan";
import { MOCK_UNITS } from "@/data/common/setup";
import {
  EOFFICE_TASKS, EVIDENCE_ITEMS, EVALUATION_ROWS, RANKING_ROWS,
  INTEGRATION_SOURCES, PDCA_ITEMS
} from "@/data/organizations/hpu2/kpi-workflow";

function getFields(fn: { description: string }, action: string) {
  const lines = fn.description.split("\n").map(x => x.trim()).filter(Boolean);
  const start = lines.findIndex(x => x.replace(/^[-–]\s*/, "") === action);
  if (start < 0) return ["Thông tin thực hiện", "Ghi chú"];
  const fields: string[] = [];
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.startsWith("-")) break;
    fields.push(line.replace(/^[-–]\s*/, "").trim());
  }
  return fields.length ? fields : ["Thông tin thực hiện", "Ghi chú"];
}

function DataPreview({ name }: { name: string }) {
  const n = name.toLowerCase();

  if (n.includes("danh mục kpi") || n.includes("metadata") || n.includes("lịch sử biến động")) {
    return <div className="function-data-table-wrap"><table className="function-data-table"><thead><tr><th>Mã KPI</th><th>Nội dung chỉ tiêu</th><th>ĐVT</th><th>Chu kỳ</th><th>Chỉ tiêu 2026–2027</th><th>Thực đo Demo</th></tr></thead><tbody>{HPU2_KPIS.map(x=><tr key={x.id}><td><b>{x.code}</b></td><td>{x.name}</td><td>{x.unit}</td><td>{x.cycle}</td><td>{x.target}</td><td>{x.currentValue}</td></tr>)}</tbody></table></div>;
  }
  if (n.includes("lĩnh vực kpi")) return <div className="function-chip-grid">{KPI_CATEGORIES.map(x=><div key={x.id}><b>{x.code}</b><span>{x.name}</span></div>)}</div>;
  if (n.includes("lĩnh vực công tác")) { const fields=[...new Set(HPU2_ANNUAL_WORK_PLAN_2026_2027.map(x=>x.field))]; return <div className="function-chip-grid">{fields.map(x=><div key={x}><b>LVCT</b><span>{x}</span></div>)}</div>; }
  if (n.includes("đơn vị tính")) { const units=["%","% đúng hạn","% hài lòng","%/năm","Cuộc","Kênh","Chương trình","Công cụ/phần mềm","Thỏa thuận","Hoạt động","Người","Bài","Dự án","Doanh nghiệp","Dashboard","Đơn vị","Học phần","Bài giảng","Trường","Đối tác","Trạng thái","Sáng kiến/Giải pháp","Sản phẩm/mô hình","Đề án","CT/hợp đồng/nhiệm vụ","Tập thể/cá nhân"]; return <div className="function-chip-grid">{units.map(x=><div key={x}><b>ĐVT</b><span>{x}</span></div>)}</div>; }
  if (n.includes("chu kỳ")) return <div className="function-chip-grid">{["Năm học","Học kỳ","Tháng","Quý","Tuần"].map(x=><div key={x}><b>CK</b><span>{x}</span></div>)}</div>;
  if (n.includes("điều kiện đánh giá")) return <div className="function-chip-grid">{["=","<",">","≤","≥"].map(x=><div key={x}><b>ĐK</b><span>{x}</span></div>)}</div>;
  if (n.includes("đơn vị")) return <div className="function-data-table-wrap"><table className="function-data-table"><thead><tr><th>Mã</th><th>Tên đơn vị</th><th>Loại</th><th>Trạng thái</th></tr></thead><tbody>{MOCK_UNITS.map(x=><tr key={x.id}><td>{x.code}</td><td>{x.name}</td><td>{x.type}</td><td>{x.status}</td></tr>)}</tbody></table></div>;
  if (n.includes("kế hoạch năm")) return <div className="function-data-table-wrap"><table className="function-data-table"><thead><tr><th>STT</th><th>Nhiệm vụ</th><th>Đơn vị chủ trì</th><th>KPI</th><th>Sản phẩm/Kết quả</th><th>Thời hạn</th><th>Thao tác</th></tr></thead><tbody>{HPU2_ANNUAL_WORK_PLAN_2026_2027.map(x=><tr key={x.id}><td>{x.no}</td><td>{x.title}</td><td>{x.leadUnit}</td><td>{x.kpiCodes.join(", ")||"—"}</td><td>{x.result}</td><td>{x.deadline}</td><td><button className="table-action">Chọn</button></td></tr>)}</tbody></table></div>;
  if (n.includes("minh chứng")) return <div className="function-data-table-wrap"><table className="function-data-table"><thead><tr><th>Tệp</th><th>Công việc</th><th>Đơn vị</th><th>Ngày nộp</th><th>Trạng thái</th></tr></thead><tbody>{EVIDENCE_ITEMS.map(x=><tr key={x.id}><td>{x.name}</td><td>{x.taskId}</td><td>{x.owner}</td><td>{x.submittedAt}</td><td>{x.status}</td></tr>)}</tbody></table></div>;
  if (n.includes("tích hợp")) return <div className="function-card-grid">{INTEGRATION_SOURCES.map(x=><div key={x.code}><b>{x.name}</b><span>{x.status}</span><small>Đồng bộ: {x.synced}</small></div>)}</div>;
  if (n.includes("đánh giá") || n.includes("tự đánh giá")) return <div className="function-data-table-wrap"><table className="function-data-table"><thead><tr><th>Đối tượng</th><th>KPI</th><th>Target</th><th>Thực đo</th><th>Tỷ lệ</th><th>Điểm</th></tr></thead><tbody>{EVALUATION_ROWS.map(x=><tr key={x.id}><td>{x.subject}</td><td>{x.kpi}</td><td>{x.target}</td><td>{x.actual}</td><td>{x.rate}%</td><td>{x.score}</td></tr>)}</tbody></table></div>;
  if (n.includes("xếp loại")) return <div className="function-data-table-wrap"><table className="function-data-table"><thead><tr><th>Hạng</th><th>Đối tượng</th><th>Điểm</th><th>Xếp loại</th></tr></thead><tbody>{RANKING_ROWS.map(x=><tr key={x.subject}><td>{x.rank}</td><td>{x.subject}</td><td>{x.score}</td><td>{x.classification}</td></tr>)}</tbody></table></div>;
  if (n.includes("pdca") || n.includes("cải tiến")) return <div className="function-data-table-wrap"><table className="function-data-table"><thead><tr><th>KPI</th><th>Vấn đề</th><th>Nguyên nhân</th><th>Giải pháp</th><th>Chu kỳ sau</th></tr></thead><tbody>{PDCA_ITEMS.map(x=><tr key={x.id}><td>{x.kpi}</td><td>{x.issue}</td><td>{x.rootCause}</td><td>{x.action}</td><td>{x.nextCycle}</td></tr>)}</tbody></table></div>;
  if (n.includes("giao việc") || n.includes("tiến độ") || n.includes("eoffice")) return <div className="function-data-table-wrap"><table className="function-data-table"><thead><tr><th>Mã việc</th><th>Công việc</th><th>Đơn vị</th><th>Người thực hiện</th><th>Tiến độ</th><th>Trạng thái</th></tr></thead><tbody>{EOFFICE_TASKS.map(x=><tr key={x.id}><td>{x.code}</td><td>{x.title}</td><td>{x.unit}</td><td>{x.assignee}</td><td>{x.progress}%</td><td>{x.status}</td></tr>)}</tbody></table></div>;
  return <div className="function-data-empty"><strong>Workspace dữ liệu</strong><p>Dữ liệu Mock Data sẽ được thao tác theo tab đang chọn.</p></div>;
}


type CrudRow = { id:number; code:string; name:string; extra:string; status:string };

function seedCrudData(name:string): CrudRow[] {
  const n=name.toLowerCase();
  if(n.includes("đơn vị tính")) return [
    {id:1,code:"DVT01",name:"Phần trăm",extra:"%",status:"Đang sử dụng"},
    {id:2,code:"DVT02",name:"Số lượng",extra:"Đơn vị",status:"Đang sử dụng"},
    {id:3,code:"DVT03",name:"Điểm",extra:"Điểm",status:"Đang sử dụng"},
    {id:4,code:"DVT04",name:"Lần",extra:"Lần",status:"Đang sử dụng"},
  ];
  if(n.includes("chu kỳ")) return [
    {id:1,code:"CK01",name:"Năm học",extra:"12 tháng",status:"Đang sử dụng"},
    {id:2,code:"CK02",name:"Học kỳ",extra:"6 tháng",status:"Đang sử dụng"},
    {id:3,code:"CK03",name:"Quý",extra:"3 tháng",status:"Đang sử dụng"},
    {id:4,code:"CK04",name:"Tháng",extra:"1 tháng",status:"Đang sử dụng"},
  ];
  if(n.includes("điều kiện")) return [
    {id:1,code:"DK01",name:"Lớn hơn hoặc bằng",extra:"≥",status:"Đang sử dụng"},
    {id:2,code:"DK02",name:"Lớn hơn",extra:">",status:"Đang sử dụng"},
    {id:3,code:"DK03",name:"Bằng",extra:"=",status:"Đang sử dụng"},
    {id:4,code:"DK04",name:"Nhỏ hơn",extra:"<",status:"Đang sử dụng"},
  ];
  if(n.includes("lĩnh vực kpi")) return KPI_CATEGORIES.map((x:any,i:number)=>({id:i+1,code:x.code,name:x.name,extra:"Lĩnh vực KPI",status:"Đang sử dụng"}));
  if(n.includes("lĩnh vực công tác")) {
    const fields=[...new Set(HPU2_ANNUAL_WORK_PLAN_2026_2027.map((x:any)=>x.field))];
    return fields.map((x:string,i:number)=>({id:i+1,code:`LVCT${String(i+1).padStart(2,"0")}`,name:x,extra:"Lĩnh vực công tác",status:"Đang sử dụng"}));
  }
  if(n.includes("danh mục kpi")) return HPU2_KPIS.map((x:any,i:number)=>({id:i+1,code:x.code,name:x.name,extra:`${x.unit} | ${x.cycle}`,status:"Đang sử dụng"}));
  if(n.includes("đơn vị")) return MOCK_UNITS.map((x:any,i:number)=>({id:i+1,code:x.code,name:x.name,extra:x.type,status:x.status}));
  return [
    {id:1,code:"DM01",name:"Dữ liệu danh mục 01",extra:"Mô tả",status:"Đang sử dụng"},
    {id:2,code:"DM02",name:"Dữ liệu danh mục 02",extra:"Mô tả",status:"Đang sử dụng"},
  ];
}

function CategoryCrud({name}:{name:string}){
  const [rows,setRows]=useState<CrudRow[]>(()=>seedCrudData(name));
  const [mode,setMode]=useState<"list"|"create"|"edit">("list");
  const [selected,setSelected]=useState<CrudRow|null>(null);
  const [keyword,setKeyword]=useState("");
  const [message,setMessage]=useState("");
  const [form,setForm]=useState({code:"",name:"",extra:"",status:"Đang sử dụng"});

  const filtered=rows.filter(x=>`${x.code} ${x.name} ${x.extra}`.toLowerCase().includes(keyword.toLowerCase()));
  const openCreate=()=>{setSelected(null);setForm({code:"",name:"",extra:"",status:"Đang sử dụng"});setMode("create");setMessage("");};
  const openEdit=(row:CrudRow)=>{setSelected(row);setForm({code:row.code,name:row.name,extra:row.extra,status:row.status});setMode("edit");setMessage("");};
  const save=()=>{
    if(!form.code.trim()||!form.name.trim()){setMessage("Vui lòng nhập Mã và Tên danh mục.");return;}
    if(mode==="create"){
      if(rows.some(x=>x.code.toLowerCase()===form.code.trim().toLowerCase())){setMessage("Mã danh mục đã tồn tại.");return;}
      setRows(prev=>[...prev,{id:Date.now(),...form}]);setMessage("Đã thêm dữ liệu danh mục.");
    } else if(selected){
      setRows(prev=>prev.map(x=>x.id===selected.id?{...x,...form}:x));setMessage("Đã cập nhật dữ liệu danh mục.");
    }
    setMode("list");
  };
  const remove=(row:CrudRow)=>{
    if(window.confirm(`Xóa "${row.name}"?`)){
      setRows(prev=>prev.filter(x=>x.id!==row.id));setMessage("Đã xóa dữ liệu danh mục.");
    }
  };

  return <section className="category-crud panel">
    <div className="crud-header">
      <div><span className="eyebrow">Quản trị danh mục</span><h3>{name}</h3><p>Quản lý dữ liệu theo mô hình CRUD.</p></div>
      {mode==="list" && <button className="btn-primary" onClick={openCreate}>+ Thêm mới</button>}
    </div>

    {message && <div className="function-action-message"><strong>Thông báo</strong><p>{message}</p></div>}

    {mode!=="list" ? <div className="crud-form-card">
      <div className="crud-form-title"><h3>{mode==="create"?"Thêm mới":"Cập nhật"} {name}</h3><button className="btn-outline" onClick={()=>setMode("list")}>← Quay lại danh sách</button></div>
      <div className="function-form-grid">
        <label className="function-form-field"><span>Mã danh mục <b>*</b></span><input value={form.code} onChange={e=>setForm({...form,code:e.target.value})} placeholder="Nhập mã"/></label>
        <label className="function-form-field"><span>Tên danh mục <b>*</b></span><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Nhập tên"/></label>
        <label className="function-form-field"><span>Thông tin bổ sung</span><input value={form.extra} onChange={e=>setForm({...form,extra:e.target.value})} placeholder="Nhập thông tin bổ sung"/></label>
        <label className="function-form-field"><span>Trạng thái</span><select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>Đang sử dụng</option><option>Ngừng sử dụng</option></select></label>
      </div>
      <div className="crud-form-actions"><button className="btn-outline" onClick={()=>setMode("list")}>Hủy</button><button className="btn-primary" onClick={save}>Lưu</button></div>
    </div> : <div className="crud-list-card">
      <div className="function-data-header">
        <div><h3>Danh sách {name}</h3><span>{rows.length} bản ghi</span></div>
        <input value={keyword} onChange={e=>setKeyword(e.target.value)} placeholder="Tìm kiếm theo mã, tên..." />
      </div>
      <div className="function-data-table-wrap"><table className="function-data-table"><thead><tr><th>STT</th><th>Mã</th><th>Tên danh mục</th><th>Thông tin</th><th>Trạng thái</th><th className="crud-actions-col">Thao tác</th></tr></thead>
      <tbody>{filtered.map((row,i)=><tr key={row.id}><td>{i+1}</td><td><b>{row.code}</b></td><td>{row.name}</td><td>{row.extra}</td><td><span className={`crud-status ${row.status==="Đang sử dụng"?"active":"inactive"}`}>{row.status}</span></td><td className="crud-row-actions"><button onClick={()=>openEdit(row)}>Sửa</button><button className="delete" onClick={()=>remove(row)}>Xóa</button></td></tr>)}
      {!filtered.length&&<tr><td colSpan={6} className="empty-row">Không tìm thấy dữ liệu.</td></tr>}</tbody></table></div>
    </div>}
  </section>
}

export default function AnalysisFunctionPage(){
  const params=useParams<{group:string;function:string}>();
  const group=HPU2_FUNCTION_GROUPS.find(g=>g.stt===params.group);
  const fn=group?.items.find(i=>i.slug===params.function);
  const [activeTab,setActiveTab]=useState(0);
  const [message,setMessage]=useState("");
  const [keyword,setKeyword]=useState("");

  const action = fn?.actionLines[activeTab] || "";
  const fields = useMemo(() => fn ? getFields(fn, action) : [], [fn, action]);

  if(!group||!fn) return <AppLayout><div className="panel"><h2>Không tìm thấy chức năng</h2><Link href="/dashboard">Về Tổng quan</Link></div></AppLayout>;

  const submitLabel = action.toLowerCase().includes("phê duyệt") ? "Xác nhận xử lý" :
    action.toLowerCase().includes("xóa") ? "Xác nhận xóa" : "Lưu";

  const isCategoryGroup = group.stt === "1";
  return <AppLayout>
    <section className="function-page-intro">
      <div className="page-back-row"><BackNavigation fallbackHref="/dashboard"/></div>
      <span className="eyebrow">{group.stt}. {group.name}</span>
      <h2>{fn.name}</h2>
      <p>{fn.description.split("\n")[0]}</p>
    </section>

    {isCategoryGroup ? <CategoryCrud name={fn.name}/> : <section className="function-workspace panel">
      <div className="function-tabs" role="tablist" aria-label={`Thao tác ${fn.name}`}>
        {fn.actionLines.map((item,index)=>
          <button key={item} role="tab" aria-selected={activeTab===index}
            className={activeTab===index?"active":""}
            onClick={()=>{setActiveTab(index);setMessage("");setKeyword("");}}>
            <span>{index+1}</span>{item}
          </button>
        )}
      </div>

      <div className="function-toolbar">
        <div className="function-toolbar-main">
          <div className="function-toolbar-title">
            <strong>{action}</strong>
            <span>Thực hiện nghiệp vụ và thao tác trực tiếp trên dữ liệu Demo.</span>
          </div>
          <div className="function-toolbar-actions">
            <button className="btn-outline" onClick={()=>setKeyword("")}>Làm mới</button>
          </div>
        </div>
      </div>

      <div className="function-editor">
        <div className="function-editor-header">
          <h3>{action}</h3>
          <span>Biểu mẫu thao tác</span>
        </div>
        <div className="function-editor-body">
          {action.toLowerCase().includes("phê duyệt") ? (
            <div className="function-approval-actions">
              <button className="btn-primary" onClick={()=>setMessage("Đã phê duyệt dữ liệu Demo.")}>Duyệt</button>
              <button className="btn-outline" onClick={()=>setMessage("Đã yêu cầu bổ sung dữ liệu Demo.")}>Yêu cầu bổ sung</button>
              <button className="btn-danger" onClick={()=>setMessage("Đã không duyệt dữ liệu Demo.")}>Không duyệt</button>
            </div>
          ) : (
            <div className="function-form-grid">
              {fields.map(field=><label className="function-form-field" key={field}>
                <span>{field}</span>
                <input placeholder={`Nhập ${field.toLowerCase()}`} />
              </label>)}
            </div>
          )}
          {message && <div className="function-action-message"><strong>Thao tác thành công</strong><p>{message}</p></div>}
        </div>
        <div className="function-editor-footer">
          <span className="function-save-success">{message ? "Đã cập nhật trạng thái Demo" : ""}</span>
          <button className="btn-primary" onClick={()=>setMessage(`Đã thực hiện: ${action}`)}>{submitLabel}</button>
        </div>
      </div>

      <div className="function-data-panel">
        <div className="function-data-header">
          <div><h3>Dữ liệu {fn.name}</h3><span>Dữ liệu thực tế QĐ + Mock Data để thao tác</span></div>
          <input value={keyword} onChange={e=>setKeyword(e.target.value)} placeholder="Tìm kiếm dữ liệu..." />
        </div>
        <DataPreview name={fn.name}/>
      </div>
    </section>}
  </AppLayout>;
}
