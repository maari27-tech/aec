import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const menu = [
  {group:"OVERVIEW", items:[["dashboard","▦","Dashboard"]]},
  {group:"MASTER MANAGEMENT", items:[
    ["company","▤","Company Master"],["category","◇","Product Category"],["products","▣","Valve Product Master"],
    ["dimensions","⌗","Size & Dimensions"],["brands","◆","Manufacturer & Brand"],["materials","▥","Material & Pressure Rating"]
  ]},
  {group:"INVENTORY MANAGEMENT", items:[
    ["inward","↓","Stock Inward / GRN"],["outward","↑","Stock Outward / Dispatch"],["stock","▦","Current Stock"],["ledger","◷","Stock Ledger"]
  ]},
  {group:"WAREHOUSE MANAGEMENT", items:[["warehouse","⌂","Warehouse"],["locations","⌖","Rack & Bin Locations"]]},
  {group:"REPORTS", items:[["reports","▥","Inventory Reports"],["lowstock","⚠","Low Stock Report"]]},
  {group:"ADMINISTRATION", items:[["users","♙","Users & Permissions"],["settings","⚙","Settings"]]}
];

const initial = {
  company:[
    {code:"COM-001",name:"L&T Valves Ltd",type:"Manufacturer",gst:"29AABCL1234F1Z5",contact:"Ramesh Kumar",phone:"9876543210",city:"Chennai",status:"Active"},
    {code:"COM-002",name:"KSB India Pvt Ltd",type:"Manufacturer",gst:"33AAECK9876D1Z1",contact:"Suresh Babu",phone:"9840012345",city:"Coimbatore",status:"Active"},
    {code:"COM-003",name:"ABC Traders",type:"Supplier",gst:"29AAHFA1122Q1Z8",contact:"Arun Prakash",phone:"9840098765",city:"Chennai",status:"Active"},
    {code:"COM-004",name:"BHEL",type:"Customer",gst:"33AAACB4146P1Z2",contact:"Divya Nair",phone:"9444011223",city:"Tiruchirappalli",status:"Active"},
    {code:"COM-005",name:"NPCIL",type:"Customer",gst:"33AAACN7788M1Z1",contact:"Ravi Kumar",phone:"9444022334",city:"Chennai",status:"Active"}
  ],
  category:[
    {code:"CAT-001",name:"Industrial Valves",parent:"—",description:"General industrial valve products",status:"Active"},
    {code:"CAT-002",name:"Safety Valves",parent:"Industrial Valves",description:"Pressure safety and relief valves",status:"Active"},
    {code:"CAT-003",name:"Control Valves",parent:"Industrial Valves",description:"Process control applications",status:"Active"},
    {code:"CAT-004",name:"Special Valves",parent:"Industrial Valves",description:"Customized and special-purpose valves",status:"Active"}
  ],
  products:[
    {code:"GV-001",name:"Gate Valve",category:"Industrial Valves",size:'2" / DN50',class:"Class 150",material:"Cast Steel",brand:"L&T",connection:"Flanged",unit:"Nos",min:10,stock:120,status:"Active"},
    {code:"BV-001",name:"Ball Valve",category:"Industrial Valves",size:'2" / DN50',class:"Class 150",material:"SS316",brand:"KSB",connection:"Flanged",unit:"Nos",min:10,stock:110,status:"Active"},
    {code:"GL-001",name:"Globe Valve",category:"Industrial Valves",size:'3" / DN80',class:"Class 300",material:"Cast Steel",brand:"L&T",connection:"Flanged",unit:"Nos",min:10,stock:90,status:"Active"},
    {code:"BF-001",name:"Butterfly Valve",category:"Industrial Valves",size:'4" / DN100',class:"Class 150",material:"Ductile Iron",brand:"KSB",connection:"Wafer",unit:"Nos",min:15,stock:60,status:"Active"},
    {code:"CV-001",name:"Check Valve",category:"Industrial Valves",size:'3" / DN80',class:"Class 150",material:"Cast Steel",brand:"BHEL",connection:"Flanged",unit:"Nos",min:10,stock:7,status:"Active"}
  ],
  dimensions:[
    {size:'½" / DN15',nb:"15",mm:"15",status:"Active"},{size:'¾" / DN20',nb:"20",mm:"20",status:"Active"},
    {size:'1" / DN25',nb:"25",mm:"25",status:"Active"},{size:'1½" / DN40',nb:"40",mm:"40",status:"Active"},
    {size:'2" / DN50',nb:"50",mm:"50",status:"Active"},{size:'3" / DN80',nb:"80",mm:"80",status:"Active"},
    {size:'4" / DN100',nb:"100",mm:"100",status:"Active"},{size:'6" / DN150',nb:"150",mm:"150",status:"Active"},
    {size:'8" / DN200',nb:"200",mm:"200",status:"Active"}
  ],
  brands:[
    {code:"BR-001",name:"L&T",manufacturer:"Larsen & Toubro",country:"India",status:"Active"},
    {code:"BR-002",name:"KSB",manufacturer:"KSB Limited",country:"India",status:"Active"},
    {code:"BR-003",name:"Audco",manufacturer:"Audco India",country:"India",status:"Active"},
    {code:"BR-004",name:"BHEL",manufacturer:"Bharat Heavy Electricals Ltd",country:"India",status:"Active"}
  ],
  materials:[
    {type:"Body Material",name:"Cast Steel",grade:"WCB",standard:"ASTM A216",status:"Active"},
    {type:"Body Material",name:"Stainless Steel",grade:"CF8M / SS316",standard:"ASTM A351",status:"Active"},
    {type:"Trim Material",name:"Stainless Steel",grade:"SS316",standard:"ASTM A276",status:"Active"},
    {type:"Pressure Rating",name:"Class 150",grade:"ASME Class 150",standard:"ASME B16.5",status:"Active"},
    {type:"Pressure Rating",name:"Class 300",grade:"ASME Class 300",standard:"ASME B16.5",status:"Active"},
    {type:"End Connection",name:"Flanged",grade:"RF / FF / RTJ",standard:"ASME B16.5",status:"Active"},
    {type:"End Connection",name:"Butt Weld",grade:"BW",standard:"ASME B16.25",status:"Active"}
  ],
  inward:[
    {date:"19-12-2026",ref:"GRN-000128",supplier:"ABC Traders",invoice:"INV-2026-078",product:"Gate Valve",size:'2" / DN50',received:20,accepted:20,rejected:0,warehouse:"Main Store",status:"Approved"},
    {date:"17-12-2026",ref:"GRN-000127",supplier:"L&T Valves Ltd",invoice:"LT-8891",product:"Butterfly Valve",size:'6" / DN150',received:15,accepted:15,rejected:0,warehouse:"Main Store",status:"Approved"},
    {date:"15-12-2026",ref:"GRN-000126",supplier:"KSB India",invoice:"KSB-2218",product:"Globe Valve",size:'2" / DN50',received:14,accepted:12,rejected:2,warehouse:"Main Store",status:"Approved"}
  ],
  outward:[
    {date:"18-12-2026",ref:"OUT-000127",party:"ABC Engineering",purpose:"Sales Dispatch",product:"Ball Valve",size:'4" / DN100',available:110,qty:10,warehouse:"Main Store",status:"Approved"},
    {date:"16-12-2026",ref:"OUT-000126",party:"Project Site – BHEL",purpose:"Project Issue",product:"Check Valve",size:'3" / DN80',available:15,qty:8,warehouse:"Dispatch Area",status:"Pending"}
  ],
  warehouse:[
    {code:"WH-001",name:"Main Store",type:"Central Warehouse",city:"Chennai",manager:"Stores Admin",status:"Active"},
    {code:"WH-002",name:"Dispatch Area",type:"Dispatch Warehouse",city:"Chennai",manager:"Dispatch Team",status:"Active"},
    {code:"WH-003",name:"Project Store",type:"Project Warehouse",city:"Tiruchirappalli",manager:"Project Stores",status:"Active"}
  ],
  locations:[
    {warehouse:"Main Store",rack:"A-01",bin:"A-01-01",description:"Gate valves – small sizes",status:"Active"},
    {warehouse:"Main Store",rack:"A-02",bin:"A-02-01",description:"Ball valves",status:"Active"},
    {warehouse:"Main Store",rack:"B-01",bin:"B-01-02",description:"Globe valves",status:"Active"},
    {warehouse:"Dispatch Area",rack:"D-01",bin:"D-01-01",description:"Ready for dispatch",status:"Active"}
  ],
  users:[
    {name:"Marimuthu M",email:"stores@advance-engg.com",role:"Stores Admin",access:"All inventory modules",status:"Active"},
    {name:"Purchase Executive",email:"purchase@advance-engg.com",role:"Purchase",access:"Company, inward, reports",status:"Active"},
    {name:"Sales Executive",email:"sales@advance-engg.com",role:"Sales",access:"Outward, stock view",status:"Active"}
  ]
};

const config = {
 company:{title:"Company Master",desc:"Manage suppliers, customers and valve manufacturers.",cols:["code","name","type","gst","contact","phone","city","status"],labels:["Company Code","Company Name","Company Type","GST Number","Contact Person","Mobile Number","City","Status"],fields:["code","name","type","gst","contact","phone","city","status"],add:"Add Company"},
 category:{title:"Product Category",desc:"Maintain valve product families and category hierarchy.",cols:["code","name","parent","description","status"],labels:["Category Code","Category Name","Parent Category","Description","Status"],fields:["code","name","parent","description","status"],add:"Add Category"},
 products:{title:"Valve Product Master",desc:"Central catalogue of valve SKUs and technical specifications.",cols:["code","name","category","size","class","material","brand","connection","unit","stock","status"],labels:["Product Code","Product Name","Category","Size / DN","Pressure Class","Body Material","Brand","End Connection","Unit","Available Qty","Status"],fields:["code","name","category","size","class","material","brand","connection","unit","min","status"],add:"Add Valve Product"},
 dimensions:{title:"Size & Dimensions Master",desc:"Maintain nominal sizes and dimensional references used by valve products.",cols:["size","nb","mm","status"],labels:["Nominal Size / DN","NB","Equivalent mm","Status"],fields:["size","nb","mm","status"],add:"Add Size"},
 brands:{title:"Manufacturer & Brand",desc:"Manage valve brands, OEMs and manufacturer references.",cols:["code","name","manufacturer","country","status"],labels:["Brand Code","Brand Name","Manufacturer","Country","Status"],fields:["code","name","manufacturer","country","status"],add:"Add Brand"},
 materials:{title:"Material & Pressure Rating",desc:"Configure body, bonnet, trim materials, pressure classes and connections.",cols:["type","name","grade","standard","status"],labels:["Attribute Type","Name","Grade / Rating","Applicable Standard","Status"],fields:["type","name","grade","standard","status"],add:"Add Specification"},
 warehouse:{title:"Warehouse Master",desc:"Manage physical warehouses and inventory holding locations.",cols:["code","name","type","city","manager","status"],labels:["Warehouse Code","Warehouse Name","Warehouse Type","City","Warehouse Manager","Status"],fields:["code","name","type","city","manager","status"],add:"Add Warehouse"},
 locations:{title:"Rack & Bin Locations",desc:"Map each valve SKU to a precise storage rack and bin.",cols:["warehouse","rack","bin","description","status"],labels:["Warehouse","Rack","Bin Location","Description","Status"],fields:["warehouse","rack","bin","description","status"],add:"Add Location"},
 users:{title:"Users & Permissions",desc:"Control application users, roles and module-level access.",cols:["name","email","role","access","status"],labels:["User Name","Email Address","Role","Access Scope","Status"],fields:["name","email","role","access","status"],add:"Add User"}
};

function App(){
 const [page,setPage]=useState("dashboard");
 const [data,setData]=useState(initial);
 const [query,setQuery]=useState("");
 const [modal,setModal]=useState(null);
 const [notice,setNotice]=useState("");
 const [dateRange,setDateRange]=useState("This Month");
 const [filter,setFilter]=useState("All");
 const [form,setForm]=useState({});
 const [selected,setSelected]=useState(null);

 const allItems=menu.flatMap(g=>g.items);
 const current=allItems.find(x=>x[0]===page);
 const title=current?.[2] || "Dashboard";
 const showNotice=(s)=>{setNotice(s);setTimeout(()=>setNotice(""),2600)};
 const records=data[page]||[];
 const filtered=useMemo(()=>records.filter(r=>Object.values(r).join(" ").toLowerCase().includes(query.toLowerCase()) && (filter==="All" || r.status===filter)),[records,query,filter,page]);
 const openAdd=(row=null)=>{setSelected(row);setForm(row?{...row}:{});setModal("edit")};
 const save=()=>{if(!Object.values(form).some(v=>String(v||"").trim())) return showNotice("Please enter the required details."); const rows=data[page]||[]; const next=selected?rows.map(r=>r===selected?form:r):[{...form},...rows];setData({...data,[page]:next});setModal(null);showNotice(selected?"Record updated successfully":"New record added successfully");};
 const nav=(id)=>{setPage(id);setQuery("");setFilter("All");};
 const stockTotal=data.products.reduce((a,p)=>a+Number(p.stock||0),0);
 const lowCount=data.products.filter(p=>Number(p.stock||0)<Number(p.min||0)).length;

 return <div className="app">
  <header className="topbar">
   <div className="brand"><div className="brandMark">A</div><div><b>ADVANCE ENGINEERING<br/>CORPORATION</b><small>VALVES&nbsp; • &nbsp;MRO&nbsp; • &nbsp;HSE</small></div></div>
   <div className="systemName">Valve Inventory Management System</div>
   <div className="globalSearch"><span>⌕</span><input placeholder="Search products, GRN, customer..." value={query} onChange={e=>setQuery(e.target.value)}/></div>
   <button className="iconButton" onClick={()=>showNotice("You are all caught up on notifications.")}>♧<i>3</i></button>
   <button className="profile" onClick={()=>showNotice("Signed in as Stores Admin") }><span>MM</span> Marimuthu M⌄</button>
  </header>
  <aside className="sidebar">
   {menu.map(group=><section className="navGroup" key={group.group}><h4>{group.group}</h4>{group.items.map(([id,icon,label])=><button key={id} className={"navItem "+(page===id?"active":"")} onClick={()=>nav(id)}><span>{icon}</span>{label}</button>)}</section>)}
   <div className="sideFooter"><b>ADVANCE ENGINEERING</b><small>Engineering a Better Tomorrow</small></div>
  </aside>
  <main className="main">
   <div className="crumb"><span>⌂</span> / {current?.[2]||"Dashboard"} <span className="crumbRight">Stores Admin&nbsp; • &nbsp;19 Dec 2026</span></div>
   {page==="dashboard"?<Dashboard data={data} stockTotal={stockTotal} lowCount={lowCount} nav={nav}/>:page==="inward"||page==="outward"?<TransactionPage kind={page} data={data} setData={setData} showNotice={showNotice}/>:page==="stock"?<StockPage data={data} query={query} setQuery={setQuery}/>:page==="ledger"?<LedgerPage data={data}/>:page==="reports"||page==="lowstock"?<ReportsPage data={data} kind={page}/>:page==="settings"?<SettingsPage showNotice={showNotice}/>:<MasterPage page={page} config={config[page]} rows={filtered} query={query} setQuery={setQuery} filter={filter} setFilter={setFilter} openAdd={openAdd} showNotice={showNotice}/>}
  </main>
  {modal&&<div className="modalShade" onClick={()=>setModal(null)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modalHead"><div><h2>{selected?"Edit":"Create"} {config[page]?.title?.replace(" Master","")||"Record"}</h2><p>Enter the details below and save the record.</p></div><button onClick={()=>setModal(null)}>×</button></div><div className="formGrid">{(config[page]?.fields||[]).map((f,i)=><label key={f}>{config[page].labels[i]}{f==="status"?<select value={form[f]||"Active"} onChange={e=>setForm({...form,[f]:e.target.value})}><option>Active</option><option>Inactive</option></select>:<input value={form[f]||""} onChange={e=>setForm({...form,[f]:e.target.value})} placeholder={"Enter "+config[page].labels[i]}/>}</label>)}</div><div className="modalActions"><button className="btn light" onClick={()=>setModal(null)}>Cancel</button><button className="btn primary" onClick={save}>Save Record</button></div></div></div>}
  {notice&&<div className="toast">✓ &nbsp;{notice}</div>}
 </div>
}

function PageHead({title,desc,action,click}){return <div className="pageHead"><div><h1>{title}</h1><p>{desc}</p></div>{action&&<button className="btn primary" onClick={click}>＋ {action}</button>}</div>}
function Toolbar({query,setQuery,filter,setFilter}){return <div className="toolbar"><div className="searchBox">⌕ <input placeholder="Search by code, name or details..." value={query} onChange={e=>setQuery(e.target.value)}/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Active</option><option>Inactive</option><option>Approved</option><option>Pending</option></select><button className="btn light" onClick={()=>setQuery("")}>Reset</button><button className="btn light" onClick={()=>window.print()}>⇩ Export</button></div>}
function MasterPage({page,config,rows,query,setQuery,filter,setFilter,openAdd,showNotice}){
 return <><PageHead title={config.title} desc={config.desc} action={config.add} click={()=>openAdd()}/><div className="contentCard"><Toolbar query={query} setQuery={setQuery} filter={filter} setFilter={setFilter}/><DataTable rows={rows} cols={config.cols} labels={config.labels} onEdit={openAdd} onView={r=>showNotice("Viewing "+(r.name||r.code||r.ref||"record"))}/><div className="tableFoot">Showing {rows.length} record(s) <span>Page 1 of 1　‹　1　›</span></div></div></>
}
function DataTable({rows,cols,labels,onEdit,onView}){
 return <div className="tableWrap"><table><thead><tr>{labels.map(l=><th key={l}>{l}</th>)}<th>Actions</th></tr></thead><tbody>{rows.length?rows.map((r,i)=><tr key={i}>{cols.map(c=><td key={c}>{c==="status"?<span className={"pill "+String(r[c]).toLowerCase()}>{r[c]}</span>:c==="stock"||c==="min"?<b>{r[c]}</b>:r[c]??"—"}</td>)}<td><button className="actionLink" onClick={()=>onView?.(r)}>View</button><button className="actionLink" onClick={()=>onEdit?.(r)}>Edit</button></td></tr>):<tr><td colSpan={cols.length+1} className="empty">No records found. Use the Add button to create a record.</td></tr>}</tbody></table></div>
}
function Dashboard({data,stockTotal,lowCount,nav}){
 const tx=[...data.inward.map(x=>({...x,type:"Inward",qty:x.accepted})),...data.outward.map(x=>({...x,type:"Outward",qty:x.qty}))].slice(0,5);
 return <><div className="welcome"><div><h1>Valve Inventory Dashboard</h1><p>Welcome to Advance Engineering Corporation</p></div><span className="dateChip">▦ &nbsp;19 December 2026</span></div>
 <div className="kpiGrid"><Kpi icon="▣" label="Total Valve Products" value={data.products.length.toLocaleString()} tone="blue"/><Kpi icon="⌂" label="Available Stock" value={stockTotal+" Nos"} tone="green"/><Kpi icon="↓" label="Stock Inward (This Month)" value="1,286 Nos" tone="orange"/><Kpi icon="↑" label="Stock Outward (This Month)" value="947 Nos" tone="purple"/><Kpi icon="⚠" label="Low Stock Alerts" value={lowCount+" Items"} tone="red"/></div>
 <div className="dashGrid"><section className="panel"><PanelTitle>Stock Movement Trend</PanelTitle><div className="chartLegend"><span>■ Inward</span><span>■ Outward</span></div><div className="barChart">{[["Jul",1200,950],["Aug",1350,1100],["Sep",1500,1200],["Oct",1420,1150],["Nov",1300,1080],["Dec",1286,947]].map(([m,a,b])=><div className="barGroup" key={m}><div className="bars"><i style={{height:(a/16)+"px"}} title={a}></i><i style={{height:(b/16)+"px"}} title={b}></i></div><small>{m} 2026</small></div>)}</div></section>
 <section className="panel"><PanelTitle>Recent Transactions <button className="textBtn" onClick={()=>nav("ledger")}>View all →</button></PanelTitle><div className="compactRows">{tx.map((r,i)=><div className="compactRow" key={i}><b>{r.ref}</b><span>{r.product}</span><span>{r.type==="Inward"?"+":"−"}{r.qty} Nos</span><em className={r.status.toLowerCase()}>{r.status}</em></div>)}</div></section></div>
 <div className="dashGrid lower"><section className="panel"><PanelTitle>Current Stock by Product</PanelTitle><DataTable rows={data.products.slice(0,4)} cols={["code","name","size","class","stock"]} labels={["Product Code","Valve","Size","Pressure Class","Available Qty"]}/></section><section className="panel"><PanelTitle>Low Stock Alerts <button className="textBtn" onClick={()=>nav("lowstock")}>View all →</button></PanelTitle>{data.products.filter(p=>p.stock<p.min).map(p=><div className="alertRow" key={p.code}><span className="alertIcon">⚠</span><div><b>{p.name} – {p.size}</b><small>Available: {p.stock} Nos &nbsp; | &nbsp; Minimum: {p.min} Nos</small></div><em>Low stock</em></div>)}{!data.products.some(p=>p.stock<p.min)&&<p className="muted">No low-stock items.</p>}</section></div>
 <div className="quickActions">{[["＋","Stock Inward","inward"],["↗","Stock Outward","outward"],["▦","Current Stock","stock"],["▤","Inventory Reports","reports"]].map(a=><button key={a[2]} onClick={()=>nav(a[2])}><b>{a[0]}</b><span>{a[1]}</span><i>→</i></button>)}</div></>
}
function Kpi({icon,label,value,tone}){return <div className={"kpi "+tone}><span>{icon}</span><div><small>{label}</small><b>{value}</b></div></div>}
function PanelTitle({children}){return <div className="panelTitle"><b>{children}</b></div>}
function TransactionPage({kind,data,setData,showNotice}){
 const inward=kind==="inward", rows=inward?data.inward:data.outward;
 const [draft,setDraft]=useState({date:"2026-12-19",party:inward?"ABC Traders":"ABC Engineering",product:"Gate Valve",size:'2" / DN50',qty:10,warehouse:"Main Store",invoice:"",purpose:"Sales Dispatch"});
 const [lines,setLines]=useState([]);
 const title=inward?"Stock Inward / Goods Receipt Note":"Stock Outward / Dispatch";
 const addLine=()=>{if(!draft.product||Number(draft.qty)<=0)return showNotice("Select a product and enter a valid quantity.");setLines([...lines,{...draft,qty:Number(draft.qty)}]);showNotice("Valve line added to transaction.");};
 const submit=()=>{if(!lines.length)return showNotice("Add at least one valve line before saving.");const ref=(inward?"GRN-":"OUT-")+String(129+rows.length).padStart(6,"0");const newRows=[{date:"19-12-2026",ref,[inward?"supplier":"party"]:draft.party,invoice:draft.invoice,product:lines[0].product,size:lines[0].size,[inward?"received":"available"]:lines[0].qty,[inward?"accepted":"qty"]:lines[0].qty,rejected:0,warehouse:draft.warehouse,purpose:draft.purpose,status:"Pending"},...rows];setData({...data,[kind]:newRows});showNotice(ref+" saved as Pending. Stock changes only after approval.");setLines([]);};
 return <><PageHead title={title} desc={inward?"Record supplier receipts, inspection results and accepted valve quantities.":"Record customer dispatches and project issues with stock availability checks."}/><div className="formCard"><div className="sectionHeading">{inward?"Supplier & Document Details":"Customer / Project Details"}</div><div className="formGrid"><label>{inward?"Supplier":"Customer / Project"} *<select value={draft.party} onChange={e=>setDraft({...draft,party:e.target.value})}>{(inward?["ABC Traders","L&T Valves Ltd","KSB India"]:["ABC Engineering","BHEL Project","NPCIL Project"]).map(x=><option>{x}</option>)}</select></label><label>{inward?"GRN Date":"Issue Date"} *<input type="date" value={draft.date} onChange={e=>setDraft({...draft,date:e.target.value})}/></label><label>{inward?"Supplier Invoice Number":"Sales Order / Project Ref"}<input placeholder="Enter reference number" value={draft.invoice} onChange={e=>setDraft({...draft,invoice:e.target.value})}/></label><label>Warehouse *<select value={draft.warehouse} onChange={e=>setDraft({...draft,warehouse:e.target.value})}><option>Main Store</option><option>Dispatch Area</option><option>Project Store</option></select></label><label>Remarks<textarea placeholder="Enter remarks / inspection notes"/></label></div></div>
 <div className="formCard"><div className="sectionHeading">Valve Details <span className="subtle">Select products from Valve Product Master</span></div><div className="formGrid four"><label>Valve Product<select value={draft.product} onChange={e=>setDraft({...draft,product:e.target.value})}>{data.products.map(p=><option>{p.name}</option>)}</select></label><label>Size / DN<select value={draft.size} onChange={e=>setDraft({...draft,size:e.target.value})}>{['½" / DN15','1" / DN25','2" / DN50','3" / DN80','4" / DN100','6" / DN150'].map(x=><option>{x}</option>)}</select></label><label>{inward?"Received Quantity":"Issue Quantity"}<input type="number" min="1" value={draft.qty} onChange={e=>setDraft({...draft,qty:e.target.value})}/></label><label>{inward?"Inspection Result":"Purpose"}<select value={draft.purpose} onChange={e=>setDraft({...draft,purpose:e.target.value})}>{(inward?["Accepted – Good Condition","Under Inspection","Damaged / Rejected"]:["Sales Dispatch","Project Issue","Internal Transfer","Return to Supplier"]).map(x=><option>{x}</option>)}</select></label></div><button className="btn primary" onClick={addLine}>＋ Add Valve to Transaction</button>
 <div className="tableWrap lineTable"><table><thead><tr><th>Product</th><th>Size</th><th>Pressure Class</th><th>{inward?"Received Qty":"Available Qty"}</th><th>{inward?"Accepted Qty":"Issue Qty"}</th><th>Action</th></tr></thead><tbody>{lines.length?lines.map((l,i)=><tr key={i}><td>{l.product}</td><td>{l.size}</td><td>Class 150</td><td>{l.qty}</td><td>{l.qty}</td><td><button className="actionLink" onClick={()=>setLines(lines.filter((_,j)=>j!==i))}>Remove</button></td></tr>):<tr><td colSpan="6" className="empty">No valve items added yet.</td></tr>}</tbody></table></div><div className="formBottom"><span>{lines.length} line item(s) &nbsp; • &nbsp; Total quantity: {lines.reduce((a,x)=>a+x.qty,0)} Nos</span><div><button className="btn light" onClick={()=>setLines([])}>Clear</button><button className="btn primary" onClick={submit}>Save as Pending</button></div></div></div>
 <div className="contentCard"><div className="cardHeader"><b>Recent {inward?"Inward / GRN":"Outward / Dispatch"} Records</b><span className="muted">Latest transactions</span></div><DataTable rows={rows} cols={inward?["date","ref","supplier","invoice","product","size","received","accepted","rejected","warehouse","status"]:["date","ref","party","purpose","product","size","available","qty","warehouse","status"]} labels={inward?["Date","GRN No.","Supplier","Invoice","Product","Size","Received","Accepted","Rejected","Warehouse","Status"]:["Date","Outward No.","Customer / Project","Purpose","Product","Size","Available","Issue Qty","Warehouse","Status"]}/></div></>
}
function StockPage({data,query,setQuery}){
 const [wh,setWh]=useState("All Warehouses");const rows=data.products.filter(p=>(p.name+" "+p.code+" "+p.size).toLowerCase().includes(query.toLowerCase()));
 return <><PageHead title="Current Stock" desc="Live valve inventory balances by product, warehouse and specification."/><div className="stockSummary"><Kpi icon="▦" label="Total SKUs" value={data.products.length} tone="blue"/><Kpi icon="⌂" label="Total Available Quantity" value={data.products.reduce((a,p)=>a+p.stock,0)+" Nos"} tone="green"/><Kpi icon="⚠" label="Below Minimum" value={data.products.filter(p=>p.stock<p.min).length} tone="red"/></div><div className="contentCard"><div className="toolbar"><div className="searchBox">⌕ <input placeholder="Search product code, valve or size..." value={query} onChange={e=>setQuery(e.target.value)}/></div><select value={wh} onChange={e=>setWh(e.target.value)}><option>All Warehouses</option><option>Main Store</option><option>Dispatch Area</option><option>Project Store</option></select><button className="btn light" onClick={()=>window.print()}>⇩ Export Stock</button></div><DataTable rows={rows.map((p,i)=>({...p,warehouse:i%2?"Dispatch Area":"Main Store",reserved:0,available:p.stock}))} cols={["code","name","category","size","class","warehouse","available","reserved","min","status"]} labels={["Product Code","Valve Product","Category","Size / DN","Pressure Class","Warehouse","Available Qty","Reserved Qty","Min Stock","Status"]}/></div></>
}
function LedgerPage({data}){
 const rows=[...data.inward.map(x=>({date:x.date,ref:x.ref,type:"Inward",product:x.product,size:x.size,in:x.accepted,out:"—",balance:"—",party:x.supplier,status:x.status})),...data.outward.map(x=>({date:x.date,ref:x.ref,type:"Outward",product:x.product,size:x.size,in:"—",out:x.qty,balance:"—",party:x.party,status:x.status}))].sort((a,b)=>b.date.localeCompare(a.date));
 return <><PageHead title="Stock Ledger" desc="Chronological audit trail of every approved inward, outward and adjustment."/><div className="contentCard"><div className="toolbar"><div className="searchBox">⌕ <input placeholder="Search transaction, product or reference..."/></div><input type="date" defaultValue="2026-12-01"/><input type="date" defaultValue="2026-12-31"/><button className="btn primary" onClick={()=>window.print()}>View Report</button><button className="btn light" onClick={()=>window.print()}>Export</button></div><DataTable rows={rows} cols={["date","ref","type","product","size","in","out","balance","party","status"]} labels={["Date","Reference No.","Movement","Product","Size","Qty In","Qty Out","Balance","Party / Project","Status"]}/><p className="note">Ledger entries are retained for audit. Approved stock movements should be corrected through reversal or adjustment, not by deleting historical rows.</p></div></>
}
function ReportsPage({data,kind}){
 const low=kind==="lowstock";const rows=data.products.filter(p=>!low||p.stock<p.min);
 return <><PageHead title={low?"Low Stock Report":"Inventory Reports"} desc={low?"Products at or below their configured reorder level.":"Review inventory valuation inputs, stock movement and product balances."}/><div className="reportCards"><Kpi icon="▦" label="Products Listed" value={rows.length} tone="blue"/><Kpi icon="⚠" label="Reorder Required" value={data.products.filter(p=>p.stock<p.min).length} tone="red"/><Kpi icon="⌂" label="Total Quantity" value={rows.reduce((a,p)=>a+p.stock,0)+" Nos"} tone="green"/></div><div className="contentCard"><div className="toolbar"><div className="searchBox">⌕ <input placeholder="Search product or category..."/></div><select><option>All Categories</option><option>Industrial Valves</option><option>Safety Valves</option></select><button className="btn light" onClick={()=>window.print()}>⇩ Export PDF</button><button className="btn light" onClick={()=>window.print()}>⇩ Export Excel</button></div><DataTable rows={rows.map(p=>({...p,reorder:p.stock<p.min?"Reorder Required":"In Stock",shortage:Math.max(0,p.min-p.stock)}))} cols={["code","name","category","size","class","stock","min","shortage","reorder"]} labels={["Product Code","Valve","Category","Size","Pressure Class","Available","Minimum","Shortage","Recommendation"]}/></div></>
}
function SettingsPage({showNotice}){return <><PageHead title="Settings" desc="Configure company profile, inventory preferences and application defaults."/><div className="settingsGrid">{[["Company Profile","Company name, logo, address and GST information"],["Inventory Preferences","Default warehouse, stock valuation and negative stock rules"],["Document Numbering","GRN, outward, purchase order and adjustment numbering"],["Notifications","Low-stock thresholds and email alert preferences"],["Units & Standards","Default units, valve standards and measurement preferences"],["Backup & Audit","Data backup, audit logs and retention settings"]].map((x,i)=><div className="settingCard" key={x[0]}><span>{["▤","▦","№","♧","⌗","◷"][i]}</span><div><b>{x[0]}</b><small>{x[1]}</small></div><button onClick={()=>showNotice(x[0]+" settings opened.")}>Configure →</button></div>)}</div></>}
createRoot(document.getElementById("root")).render(<App/>);