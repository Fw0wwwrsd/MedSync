import { useState, useMemo } from "react";
import {
  LayoutDashboard, Calendar, ClipboardList, Users, UserCog,
  BarChart2, Settings, Plus, Bell, Search, CheckCircle,
  AlertCircle, MessageSquare, ArrowUpRight, ArrowDownRight,
  Activity, LogOut, X, Edit2, Download, TrendingUp, DollarSign,
  ChevronRight, RefreshCw
} from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

const DOCTORS = [
  { id:1, name:"Dr. Sarah Maluleke", specialty:"General Practitioner", color:"#0D9488", light:"#CCFBF1", initials:"SM", hpcsa:"MP 0123456", days:"Mon – Fri",       phone:"015 307 1234" },
  { id:2, name:"Dr. John Ndlovu",    specialty:"Paediatrics",          color:"#7C3AED", light:"#EDE9FE", initials:"JN", hpcsa:"MP 0234567", days:"Mon, Wed, Fri", phone:"015 307 2345" },
  { id:3, name:"Dr. Priya Naidoo",   specialty:"Gynaecology",          color:"#D97706", light:"#FEF3C7", initials:"PN", hpcsa:"MP 0345678", days:"Tue, Thu, Fri", phone:"015 307 3456" },
];

const ST = {
  completed:         { label:"Completed",       bg:"#D1FAE5", tc:"#065F46", dot:"#10B981" },
  "in-consultation": { label:"In consultation", bg:"#CCFBF1", tc:"#0F766E", dot:"#14B8A6" },
  "checked-in":      { label:"Checked in",      bg:"#DBEAFE", tc:"#1E3A8A", dot:"#3B82F6" },
  confirmed:         { label:"Confirmed",        bg:"#EDE9FE", tc:"#4C1D95", dot:"#7C3AED" },
  pending:           { label:"Pending",          bg:"#FEF3C7", tc:"#78350F", dot:"#F59E0B" },
  cancelled:         { label:"Cancelled",        bg:"#FEE2E2", tc:"#7F1D1D", dot:"#EF4444" },
  "no-show":         { label:"No-show",          bg:"#F1F5F9", tc:"#475569", dot:"#94A3B8" },
};

const APTS = [
  { id:1,  name:"Thembi Chauke",     time:"08:00", dur:30, doc:1, type:"Consultation", status:"completed",        ph:"072 456 7890", aid:"Discovery Health" },
  { id:2,  name:"Moses Sithole",     time:"08:30", dur:30, doc:2, type:"Follow-up",    status:"completed",        ph:"083 234 5678", aid:"Momentum" },
  { id:3,  name:"Precious Mabunda",  time:"09:00", dur:45, doc:1, type:"Consultation", status:"in-consultation",  ph:"060 123 4567", aid:"Bonitas" },
  { id:4,  name:"Sipho Khoza",       time:"09:30", dur:30, doc:3, type:"Check-up",     status:"checked-in",       ph:"071 890 1234", aid:"Fedhealth" },
  { id:5,  name:"Nomsa Baloyi",      time:"10:00", dur:30, doc:2, type:"Consultation", status:"confirmed",        ph:"079 567 8901", aid:"Discovery Health" },
  { id:6,  name:"Andile Mthembu",    time:"10:30", dur:30, doc:1, type:"Follow-up",    status:"confirmed",        ph:"083 901 2345", aid:"GEMS" },
  { id:7,  name:"Lindiwe Zungu",     time:"11:00", dur:45, doc:3, type:"Consultation", status:"confirmed",        ph:"060 234 5678", aid:"Bonitas" },
  { id:8,  name:"David Maake",       time:"11:30", dur:30, doc:2, type:"Check-up",     status:"pending",          ph:"072 345 6789", aid:"Medihelp" },
  { id:9,  name:"Zanele Malele",     time:"12:00", dur:30, doc:1, type:"Consultation", status:"no-show",          ph:"083 456 7890", aid:"None" },
  { id:10, name:"Bongani Hlongwane", time:"14:00", dur:30, doc:1, type:"Follow-up",    status:"confirmed",        ph:"079 678 9012", aid:"Discovery Health" },
  { id:11, name:"Fatima Shaikh",     time:"14:30", dur:45, doc:3, type:"Consultation", status:"confirmed",        ph:"071 789 0123", aid:"Medihelp" },
  { id:12, name:"Peter Mokwena",     time:"15:00", dur:30, doc:2, type:"Check-up",     status:"confirmed",        ph:"083 890 1234", aid:"Bonitas" },
  { id:13, name:"Seun Molefe",       time:"15:30", dur:30, doc:1, type:"Consultation", status:"pending",          ph:"060 901 2345", aid:"Discovery Health" },
  { id:14, name:"Mpho Ramaphosa",    time:"16:00", dur:30, doc:3, type:"Follow-up",    status:"confirmed",        ph:"072 012 3456", aid:"Fedhealth" },
];

const PATIENTS_LIST = [
  { id:1,  name:"Thembi Chauke",     ph:"072 456 7890", aid:"Discovery Health", last:"Today",  visits:8,  doc:1, gender:"Female", dob:"1985-03-12" },
  { id:2,  name:"Moses Sithole",     ph:"083 234 5678", aid:"Momentum",         last:"Today",  visits:12, doc:2, gender:"Male",   dob:"1972-08-22" },
  { id:3,  name:"Precious Mabunda",  ph:"060 123 4567", aid:"Bonitas",          last:"Today",  visits:3,  doc:1, gender:"Female", dob:"1990-11-05" },
  { id:4,  name:"Sipho Khoza",       ph:"071 890 1234", aid:"Fedhealth",        last:"Today",  visits:5,  doc:3, gender:"Male",   dob:"1965-06-18" },
  { id:5,  name:"Nomsa Baloyi",      ph:"079 567 8901", aid:"Discovery Health", last:"12 Jun", visits:2,  doc:2, gender:"Female", dob:"1998-01-30" },
  { id:6,  name:"Andile Mthembu",    ph:"083 901 2345", aid:"GEMS",             last:"10 Jun", visits:6,  doc:1, gender:"Male",   dob:"1980-07-14" },
  { id:7,  name:"Lindiwe Zungu",     ph:"060 234 5678", aid:"Bonitas",          last:"5 Jun",  visits:4,  doc:3, gender:"Female", dob:"1993-04-27" },
  { id:8,  name:"David Maake",       ph:"072 345 6789", aid:"Medihelp",         last:"1 Jun",  visits:9,  doc:2, gender:"Male",   dob:"1955-09-08" },
  { id:9,  name:"Bongani Hlongwane", ph:"079 678 9012", aid:"Discovery Health", last:"3 Jun",  visits:7,  doc:1, gender:"Male",   dob:"1975-02-28" },
  { id:10, name:"Fatima Shaikh",     ph:"071 789 0123", aid:"Medihelp",         last:"8 Jun",  visits:1,  doc:3, gender:"Female", dob:"1988-10-03" },
];

const WEEK_DATA  = [{d:"Mon",t:18,n:2,c:1},{d:"Tue",t:22,n:1,c:2},{d:"Wed",t:15,n:3,c:0},{d:"Thu",t:24,n:0,c:1},{d:"Fri",t:20,n:2,c:3},{d:"Today",t:14,n:1,c:1}];
const TREND_DATA = [{w:"Wk1",r:14},{w:"Wk2",r:10},{w:"Wk3",r:12},{w:"Wk4",r:8},{w:"Wk5",r:9},{w:"Wk6",r:6},{w:"Wk7",r:7},{w:"Wk8",r:5}];
const APT_TYPES  = [{n:"Consultation",v:46,c:"#0D9488"},{n:"Follow-up",v:28,c:"#7C3AED"},{n:"Check-up",v:18,c:"#D97706"},{n:"Procedure",v:8,c:"#3B82F6"}];

const getDoc   = id => DOCTORS.find(d => d.id === id);
const initials = name => name.split(" ").map(n => n[0]).join("").slice(0,2).toUpperCase();
const today    = new Date().toLocaleDateString("en-ZA", { weekday:"long", year:"numeric", month:"long", day:"numeric" });
const card     = { background:"#fff", borderRadius:12, border:"1px solid #E2E8F0", padding:20 };
const lbl      = { fontSize:11, fontWeight:600, color:"#94A3B8", letterSpacing:"0.06em", textTransform:"uppercase", marginBottom:4, display:"block" };

function Avatar({ name, size=32, color="#0D9488" }) {
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", background:color, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:size*0.34, fontWeight:700, flexShrink:0 }}>
      {initials(name)}
    </div>
  );
}

function StatusPill({ status, small }) {
  const s = ST[status] || ST.pending;
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:5, padding:small?"2px 8px":"3px 10px", borderRadius:99, fontSize:11, fontWeight:600, background:s.bg, color:s.tc, whiteSpace:"nowrap" }}>
      <span style={{ width:5, height:5, borderRadius:"50%", background:s.dot, flexShrink:0 }} />{s.label}
    </span>
  );
}

function DocChip({ doctorId }) {
  const d = getDoc(doctorId);
  if (!d) return null;
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:5, padding:"3px 9px", borderRadius:99, background:d.light, color:d.color, fontSize:11, fontWeight:600, whiteSpace:"nowrap" }}>
      <span style={{ width:14, height:14, borderRadius:"50%", background:d.color, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:8, fontWeight:700, flexShrink:0 }}>{d.initials}</span>
      {d.name}
    </span>
  );
}

const NAV = [
  { id:"overview",     label:"Overview",        Icon:LayoutDashboard },
  { id:"calendar",     label:"Schedule",        Icon:Calendar },
  { id:"appointments", label:"Appointments",    Icon:ClipboardList },
  { id:"patients",     label:"Patients",        Icon:Users },
  { id:"staff",        label:"Doctors & staff", Icon:UserCog },
  { id:"analytics",    label:"Analytics",       Icon:BarChart2 },
  { id:"settings",     label:"Settings",        Icon:Settings },
];

function Sidebar({ active, set }) {
  return (
    <div style={{ width:216, background:"#0D1B2A", display:"flex", flexDirection:"column", height:"100vh", flexShrink:0, position:"sticky", top:0 }}>
      <div style={{ padding:"22px 18px 16px", borderBottom:"1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:32, height:32, borderRadius:8, background:"#0D9488", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Activity size={17} color="#fff" />
          </div>
          <div>
            <div style={{ color:"#fff", fontSize:14, fontWeight:700, letterSpacing:"-0.02em" }}>MediSync</div>
            <div style={{ color:"#475569", fontSize:11, marginTop:1 }}>Tzaneen Medical Centre</div>
          </div>
        </div>
      </div>

      <div style={{ margin:"12px 14px 4px", padding:"8px 12px", borderRadius:8, background:"rgba(13,148,136,0.1)", border:"1px solid rgba(13,148,136,0.2)" }}>
        <div style={{ fontSize:10, color:"#64748B", fontWeight:500 }}>Today</div>
        <div style={{ fontSize:14, fontWeight:700, color:"#14B8A6", marginTop:2 }}>14 appointments</div>
      </div>

      <nav style={{ flex:1, padding:"8px 10px", overflowY:"auto" }}>
        {NAV.map(({ id, label, Icon }) => {
          const on = active === id;
          return (
            <button key={id} onClick={() => set(id)} style={{ width:"100%", display:"flex", alignItems:"center", gap:9, padding:"9px 10px", borderRadius:8, background:on?"rgba(13,148,136,0.12)":"transparent", color:on?"#14B8A6":"#64748B", border:"none", cursor:"pointer", marginBottom:2, textAlign:"left", borderLeft:on?"2px solid #14B8A6":"2px solid transparent", fontSize:13, fontWeight:on?600:400 }}>
              <Icon size={15} />{label}
            </button>
          );
        })}
      </nav>

      <div style={{ padding:14, borderTop:"1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:9 }}>
          <Avatar name="Refilwe Mokoena" size={30} color="#1E3A5F" />
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ color:"#CBD5E1", fontSize:12, fontWeight:600, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>Refilwe Mokoena</div>
            <div style={{ color:"#475569", fontSize:11 }}>Receptionist</div>
          </div>
          <LogOut size={13} color="#475569" style={{ cursor:"pointer", flexShrink:0 }} />
        </div>
      </div>
    </div>
  );
}

function TopBar({ active, onNew }) {
  const titles = { overview:"Overview", calendar:"Schedule", appointments:"Appointments", patients:"Patients", staff:"Doctors & staff", analytics:"Analytics", settings:"Settings" };
  return (
    <div style={{ height:58, background:"#fff", borderBottom:"1px solid #E2E8F0", display:"flex", alignItems:"center", padding:"0 22px", gap:14, position:"sticky", top:0, zIndex:10, flexShrink:0 }}>
      <div style={{ flex:1 }}>
        <div style={{ fontSize:15, fontWeight:700, color:"#0F172A" }}>{titles[active]}</div>
        <div style={{ fontSize:11, color:"#94A3B8", marginTop:1 }}>{today}</div>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:6, width:260, background:"#F8FAFC", border:"1px solid #E2E8F0", borderRadius:8, padding:"0 10px", height:34 }}>
        <Search size={13} color="#94A3B8" />
        <input placeholder="Search patients or appointments…" style={{ border:"none", background:"transparent", outline:"none", fontSize:12, color:"#0F172A", flex:1, minWidth:0 }} />
      </div>
      <button style={{ width:34, height:34, borderRadius:8, border:"1px solid #E2E8F0", background:"#fff", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", position:"relative", flexShrink:0 }}>
        <Bell size={15} color="#64748B" />
        <span style={{ position:"absolute", top:7, right:7, width:6, height:6, borderRadius:"50%", background:"#EF4444", border:"1.5px solid #fff" }} />
      </button>
      <button onClick={onNew} style={{ display:"flex", alignItems:"center", gap:6, padding:"0 14px", height:34, borderRadius:8, background:"#0D9488", color:"#fff", border:"none", cursor:"pointer", fontSize:12, fontWeight:600, flexShrink:0 }}>
        <Plus size={13} /> New appointment
      </button>
    </div>
  );
}

function KPICard({ label, value, sub, change, up, color, Icon }) {
  return (
    <div style={{ ...card, borderLeft:`3px solid ${color}` }}>
      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:10 }}>
        <div>
          <span style={lbl}>{label}</span>
          <div style={{ fontSize:28, fontWeight:700, color:"#0F172A", lineHeight:1.05, marginTop:4 }}>{value}</div>
          {sub && <div style={{ fontSize:11, color:"#64748B", marginTop:4 }}>{sub}</div>}
        </div>
        <div style={{ width:36, height:36, borderRadius:9, background:`${color}18`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <Icon size={17} color={color} />
        </div>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:3, fontSize:12 }}>
        {up ? <ArrowUpRight size={13} color="#10B981" /> : <ArrowDownRight size={13} color="#EF4444" />}
        <span style={{ color:up?"#10B981":"#EF4444", fontWeight:600 }}>{change}</span>
        <span style={{ color:"#94A3B8", marginLeft:2 }}>vs yesterday</span>
      </div>
    </div>
  );
}

function OverviewView({ apts, onCheckin }) {
  const [docFilter, setDocFilter] = useState(0);
  const stats = useMemo(() => ({
    total:     apts.length,
    confirmed: apts.filter(a => ["confirmed","checked-in","in-consultation"].includes(a.status)).length,
    completed: apts.filter(a => a.status === "completed").length,
    noShows:   apts.filter(a => a.status === "no-show").length,
  }), [apts]);
  const visible  = docFilter === 0 ? apts : apts.filter(a => a.doc === docFilter);
  const upcoming = apts.filter(a => ["confirmed","pending"].includes(a.status)).slice(0, 5);

  return (
    <div style={{ padding:22 }}>
      <div style={{ display:"flex", gap:8, marginBottom:18, flexWrap:"wrap", alignItems:"center" }}>
        {[["Check in patient","#0D9488"],["Block time slot","#7C3AED"],["Send reminders","#D97706"],["Add walk-in","#3B82F6"]].map(([l,c]) => (
          <button key={l} style={{ padding:"6px 14px", borderRadius:8, background:`${c}12`, border:`1px solid ${c}35`, color:c, fontSize:12, fontWeight:600, cursor:"pointer" }}>{l}</button>
        ))}
        <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:6, fontSize:11, color:"#94A3B8" }}>
          <RefreshCw size={11} /> Live
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(185px,1fr))", gap:12, marginBottom:18 }}>
        <KPICard label="Today's appointments" value={stats.total} change="+2" up={true}  color="#0D9488" Icon={Activity} />
        <KPICard label="Confirmed" value={stats.confirmed} sub={`${Math.round(stats.confirmed/stats.total*100)}% of today`} change="+1" up={true}  color="#7C3AED" Icon={CheckCircle} />
        <KPICard label="Completed" value={stats.completed} change="+3" up={true}  color="#3B82F6" Icon={CheckCircle} />
        <KPICard label="No-shows"  value={stats.noShows}   change="-2" up={false} color="#EF4444" Icon={AlertCircle} />
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 304px", gap:16 }}>
        <div style={card}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14, gap:8, flexWrap:"wrap" }}>
            <div style={{ fontSize:14, fontWeight:700, color:"#0F172A" }}>Today's timeline</div>
            <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
              {[["All",0],...DOCTORS.map(d => [d.name.replace("Dr. ","Dr. ").split(" ").slice(-1)[0], d.id])].map(([l, id]) => (
                <button key={id} onClick={() => setDocFilter(id)} style={{ padding:"3px 10px", borderRadius:99, fontSize:11, fontWeight:600, border:"none", cursor:"pointer", background:docFilter===id?"#0D9488":"#F1F5F9", color:docFilter===id?"#fff":"#64748B" }}>{l}</button>
              ))}
            </div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
            {visible.map(a => {
              const d = getDoc(a.doc);
              return (
                <div key={a.id} style={{ display:"flex", alignItems:"center", gap:11, padding:"9px 11px", borderRadius:8, background:"#F8FAFC", border:"1px solid #E2E8F0" }}>
                  <div style={{ width:40, textAlign:"center", flexShrink:0 }}>
                    <div style={{ fontSize:12, fontWeight:700, color:"#0F172A" }}>{a.time}</div>
                    <div style={{ fontSize:10, color:"#94A3B8" }}>{a.dur}m</div>
                  </div>
                  <div style={{ width:3, height:34, borderRadius:2, background:d?.color||"#E2E8F0", flexShrink:0 }} />
                  <Avatar name={a.name} size={26} color={d?.color||"#94A3B8"} />
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:13, fontWeight:600, color:"#0F172A", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{a.name}</div>
                    <div style={{ fontSize:11, color:"#64748B" }}>{a.type} · {d?.specialty}</div>
                  </div>
                  <StatusPill status={a.status} />
                  {a.status === "confirmed" && (
                    <button onClick={() => onCheckin(a.id)} style={{ padding:"4px 10px", borderRadius:6, background:"#0D9488", color:"#fff", border:"none", cursor:"pointer", fontSize:11, fontWeight:600, flexShrink:0 }}>Check in</button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          <div style={{ ...card, background:"#0D1B2A", border:"none" }}>
            <span style={{ ...lbl, color:"#475569" }}>Waiting room</span>
            <div style={{ fontSize:34, fontWeight:700, color:"#14B8A6", margin:"6px 0 4px", lineHeight:1 }}>3</div>
            <div style={{ fontSize:12, color:"#64748B", marginBottom:12 }}>patients currently in-clinic</div>
            {[["Precious Mabunda","12 min"],["Sipho Khoza","8 min"],["Nomsa Baloyi","4 min"]].map(([n,w]) => (
              <div key={n} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:6 }}>
                <span style={{ fontSize:12, color:"#94A3B8" }}>{n}</span>
                <span style={{ fontSize:11, color:"#475569", background:"rgba(255,255,255,0.06)", padding:"2px 8px", borderRadius:99 }}>Wait {w}</span>
              </div>
            ))}
          </div>

          <div style={card}>
            <div style={{ fontSize:13, fontWeight:700, color:"#0F172A", marginBottom:10 }}>Alerts</div>
            {[
              ["#F59E0B","#FEF3C7","#78350F","2 unconfirmed tomorrow — no response yet"],
              ["#EF4444","#FEE2E2","#7F1D1D","Zanele Malele no-show — 12:00 slot open"],
              ["#3B82F6","#DBEAFE","#1E3A8A","Dr. Ndlovu 11:30 slot pending confirmation"],
            ].map(([dot,bg,tc,msg]) => (
              <div key={msg} style={{ padding:"8px 10px", borderRadius:8, background:bg, borderLeft:`3px solid ${dot}`, fontSize:12, color:tc, marginBottom:7, lineHeight:1.4 }}>{msg}</div>
            ))}
          </div>

          <div style={card}>
            <div style={{ fontSize:13, fontWeight:700, color:"#0F172A", marginBottom:10 }}>Next confirmed</div>
            <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
              {upcoming.map(a => (
                <div key={a.id} style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <Avatar name={a.name} size={26} color={getDoc(a.doc)?.color||"#94A3B8"} />
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:12, fontWeight:600, color:"#0F172A", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{a.name}</div>
                    <div style={{ fontSize:11, color:"#94A3B8" }}>{a.time} · {a.type}</div>
                  </div>
                  <StatusPill status={a.status} small />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CalendarView({ apts }) {
  const HOURS = Array.from({length:10}, (_,i) => `${(i+7).toString().padStart(2,"0")}:00`);
  const PX = 68, START = 7;
  const top    = a => { const [h,m] = a.time.split(":").map(Number); return ((h-START)+m/60)*PX; };
  const height = a => Math.max((a.dur/60)*PX - 3, 24);

  return (
    <div style={{ padding:22 }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
        {["Day","Week","Month"].map((v,i) => (
          <button key={v} style={{ padding:"5px 14px", borderRadius:8, border:"1px solid #E2E8F0", background:i===0?"#0D9488":"#fff", color:i===0?"#fff":"#64748B", cursor:"pointer", fontSize:12, fontWeight:600 }}>{v}</button>
        ))}
        <div style={{ marginLeft:"auto", fontSize:13, fontWeight:600, color:"#0F172A" }}>Tuesday, 16 June 2026</div>
      </div>

      <div style={{ ...card, padding:0, overflow:"hidden" }}>
        <div style={{ display:"grid", gridTemplateColumns:"56px repeat(3,1fr)", borderBottom:"1px solid #E2E8F0" }}>
          <div style={{ background:"#F8FAFC" }} />
          {DOCTORS.map(d => (
            <div key={d.id} style={{ padding:"12px 14px", background:"#F8FAFC", borderLeft:"1px solid #E2E8F0", display:"flex", alignItems:"center", gap:9 }}>
              <div style={{ width:32, height:32, borderRadius:"50%", background:d.color, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, flexShrink:0 }}>{d.initials}</div>
              <div style={{ minWidth:0 }}>
                <div style={{ fontSize:12, fontWeight:700, color:"#0F172A", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{d.name}</div>
                <div style={{ fontSize:11, color:"#64748B" }}>{d.specialty}</div>
              </div>
              <div style={{ marginLeft:"auto", fontSize:11, fontWeight:700, color:d.color, background:d.light, padding:"2px 8px", borderRadius:99, flexShrink:0 }}>
                {apts.filter(a=>a.doc===d.id).length}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"56px repeat(3,1fr)", overflowY:"auto", maxHeight:520 }}>
          <div style={{ borderRight:"1px solid #E2E8F0" }}>
            {HOURS.map(h => (
              <div key={h} style={{ height:PX, display:"flex", alignItems:"flex-start", justifyContent:"flex-end", paddingRight:8, paddingTop:6 }}>
                <span style={{ fontSize:10, color:"#94A3B8", fontWeight:500 }}>{h}</span>
              </div>
            ))}
          </div>

          {DOCTORS.map(d => (
            <div key={d.id} style={{ borderLeft:"1px solid #E2E8F0", position:"relative", height:HOURS.length*PX }}>
              {HOURS.map((_,i) => (
                <div key={i} style={{ position:"absolute", top:i*PX, left:0, right:0, borderTop:"1px solid #F1F5F9" }} />
              ))}
              {apts.filter(a=>a.doc===d.id).map(a => (
                <div key={a.id} title={`${a.name} — ${a.type} (${a.dur}min)`} style={{ position:"absolute", left:4, right:4, top:top(a), height:height(a), background:d.light, borderLeft:`3px solid ${d.color}`, borderRadius:"0 6px 6px 0", padding:"4px 8px", overflow:"hidden", cursor:"pointer" }}>
                  <div style={{ fontSize:11, fontWeight:700, color:d.color, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{a.name}</div>
                  <div style={{ fontSize:10, color:d.color, opacity:.7 }}>{a.time} · {a.dur}min</div>
                  {a.dur >= 30 && <StatusPill status={a.status} small />}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AppointmentsView({ apts, setApts }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => {
    let list = apts;
    if (filter !== "all") list = list.filter(a => a.status === filter);
    if (search) list = list.filter(a => a.name.toLowerCase().includes(search.toLowerCase()) || a.ph.includes(search));
    return list;
  }, [apts, filter, search]);
  const statuses = ["all","confirmed","pending","checked-in","in-consultation","completed","no-show","cancelled"];

  return (
    <div style={{ padding:22 }}>
      <div style={card}>
        <div style={{ display:"flex", gap:8, marginBottom:14, flexWrap:"wrap", alignItems:"center" }}>
          <div style={{ display:"flex", alignItems:"center", gap:6, flex:1, minWidth:180, background:"#F8FAFC", border:"1px solid #E2E8F0", borderRadius:8, padding:"0 10px", height:34 }}>
            <Search size={13} color="#94A3B8" />
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search patient name or phone…" style={{ border:"none", background:"transparent", outline:"none", fontSize:12, color:"#0F172A", flex:1, minWidth:0 }} />
          </div>
          <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
            {statuses.map(s => {
              const cfg = s !== "all" ? ST[s] : null;
              const on  = filter === s;
              return (
                <button key={s} onClick={()=>setFilter(s)} style={{ padding:"4px 10px", borderRadius:99, fontSize:11, fontWeight:600, cursor:"pointer", border:"none", background:on?(cfg?.bg||"#0D9488"):"#F1F5F9", color:on?(cfg?.tc||"#fff"):"#64748B" }}>
                  {s === "all" ? "All" : ST[s]?.label}
                </button>
              );
            })}
          </div>
          <button style={{ display:"flex", alignItems:"center", gap:5, padding:"7px 12px", borderRadius:8, background:"#F1F5F9", border:"none", cursor:"pointer", fontSize:12, color:"#475569", flexShrink:0 }}>
            <Download size={12} /> Export
          </button>
        </div>

        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
            <thead>
              <tr style={{ borderBottom:"1px solid #E2E8F0" }}>
                {["Patient","Time","Doctor","Type","Medical aid","Status","Actions"].map(h => (
                  <th key={h} style={{ padding:"8px 10px", textAlign:"left", fontSize:10, fontWeight:700, color:"#94A3B8", letterSpacing:"0.06em", whiteSpace:"nowrap" }}>{h.toUpperCase()}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id} style={{ borderBottom:"1px solid #F8FAFC" }}>
                  <td style={{ padding:"10px" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <Avatar name={a.name} size={28} color={getDoc(a.doc)?.color||"#94A3B8"} />
                      <div>
                        <div style={{ fontWeight:600, color:"#0F172A", fontSize:13 }}>{a.name}</div>
                        <div style={{ fontSize:11, color:"#94A3B8" }}>{a.ph}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding:"10px", fontWeight:700, color:"#0F172A", whiteSpace:"nowrap" }}>{a.time}</td>
                  <td style={{ padding:"10px" }}><DocChip doctorId={a.doc} /></td>
                  <td style={{ padding:"10px", color:"#475569", fontSize:12 }}>{a.type}</td>
                  <td style={{ padding:"10px", color:"#475569", fontSize:12 }}>{a.aid}</td>
                  <td style={{ padding:"10px" }}><StatusPill status={a.status} /></td>
                  <td style={{ padding:"10px" }}>
                    <div style={{ display:"flex", gap:5 }}>
                      {a.status === "confirmed" && (
                        <button onClick={()=>setApts(p=>p.map(x=>x.id===a.id?{...x,status:"checked-in"}:x))} style={{ padding:"4px 9px", borderRadius:6, background:"#CCFBF1", color:"#0F766E", border:"none", cursor:"pointer", fontSize:11, fontWeight:600 }}>Check in</button>
                      )}
                      <button style={{ padding:"5px", borderRadius:6, background:"#F1F5F9", border:"none", cursor:"pointer", display:"flex" }}><Edit2 size={12} color="#64748B" /></button>
                      <button style={{ padding:"5px", borderRadius:6, background:"#F1F5F9", border:"none", cursor:"pointer", display:"flex" }}><MessageSquare size={12} color="#64748B" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} style={{ padding:"36px 0", textAlign:"center", color:"#94A3B8", fontSize:13 }}>No appointments match this filter</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:14, paddingTop:14, borderTop:"1px solid #E2E8F0", fontSize:12, color:"#94A3B8" }}>
          <span>Showing {filtered.length} of {apts.length} appointments</span>
          <span>Tue 16 Jun 2026</span>
        </div>
      </div>
    </div>
  );
}

function PatientsView() {
  const [search, setSearch] = useState("");
  const [sel,    setSel]    = useState(null);
  const filtered = PATIENTS_LIST.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.ph.includes(search));
  const patient  = sel ? PATIENTS_LIST.find(p => p.id === sel) : null;

  return (
    <div style={{ padding:22 }}>
      <div style={{ display:"grid", gridTemplateColumns:patient?"1fr 316px":"1fr", gap:16, alignItems:"start" }}>
        <div style={card}>
          <div style={{ display:"flex", gap:8, marginBottom:14, alignItems:"center" }}>
            <div style={{ display:"flex", alignItems:"center", gap:6, flex:1, background:"#F8FAFC", border:"1px solid #E2E8F0", borderRadius:8, padding:"0 10px", height:34 }}>
              <Search size={13} color="#94A3B8" />
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name or phone…" style={{ border:"none", background:"transparent", outline:"none", fontSize:12, color:"#0F172A", flex:1, minWidth:0 }} />
            </div>
            <button style={{ display:"flex", alignItems:"center", gap:5, padding:"7px 14px", borderRadius:8, background:"#0D9488", color:"#fff", border:"none", cursor:"pointer", fontSize:12, fontWeight:600, flexShrink:0 }}>
              <Plus size={13} /> New patient
            </button>
          </div>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
            <thead>
              <tr style={{ borderBottom:"1px solid #E2E8F0" }}>
                {["Patient","Phone","Medical aid","Last visit","Visits","Preferred doctor"].map(h => (
                  <th key={h} style={{ padding:"7px 10px", textAlign:"left", fontSize:10, fontWeight:700, color:"#94A3B8", letterSpacing:"0.05em", whiteSpace:"nowrap" }}>{h.toUpperCase()}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} onClick={()=>setSel(p.id===sel?null:p.id)} style={{ borderBottom:"1px solid #F8FAFC", cursor:"pointer", background:sel===p.id?"#F0FDFA":"transparent" }}>
                  <td style={{ padding:"9px 10px" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <Avatar name={p.name} size={26} color={getDoc(p.doc)?.color||"#94A3B8"} />
                      <span style={{ fontWeight:600, color:"#0F172A" }}>{p.name}</span>
                    </div>
                  </td>
                  <td style={{ padding:"9px 10px", color:"#475569" }}>{p.ph}</td>
                  <td style={{ padding:"9px 10px", color:"#475569" }}>{p.aid}</td>
                  <td style={{ padding:"9px 10px", color:"#475569" }}>{p.last}</td>
                  <td style={{ padding:"9px 10px", textAlign:"center" }}>
                    <span style={{ background:"#F1F5F9", borderRadius:99, padding:"2px 8px", fontSize:11, fontWeight:600, color:"#475569" }}>{p.visits}</span>
                  </td>
                  <td style={{ padding:"9px 10px" }}><DocChip doctorId={p.doc} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {patient && (
          <div style={{ ...card, padding:0, overflow:"hidden" }}>
            <div style={{ background:getDoc(patient.doc)?.color||"#0D9488", padding:"20px 18px", position:"relative" }}>
              <button onClick={()=>setSel(null)} style={{ position:"absolute", top:12, right:12, background:"rgba(255,255,255,0.15)", border:"none", borderRadius:6, width:26, height:26, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
                <X size={12} color="#fff" />
              </button>
              <Avatar name={patient.name} size={44} color="rgba(255,255,255,0.2)" />
              <div style={{ marginTop:10, color:"#fff", fontSize:15, fontWeight:700 }}>{patient.name}</div>
              <div style={{ color:"rgba(255,255,255,0.72)", fontSize:12, marginTop:2 }}>{patient.gender} · DOB {patient.dob}</div>
            </div>
            <div style={{ padding:16 }}>
              {[["Phone",patient.ph],["Medical aid",patient.aid],["Total visits",patient.visits],["Last visit",patient.last],["Preferred doctor",getDoc(patient.doc)?.name]].map(([l,v])=>(
                <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"7px 0", borderBottom:"1px solid #F8FAFC" }}>
                  <span style={{ fontSize:12, color:"#94A3B8" }}>{l}</span>
                  <span style={{ fontSize:12, fontWeight:600, color:"#0F172A" }}>{v}</span>
                </div>
              ))}
              <div style={{ display:"flex", gap:8, marginTop:14 }}>
                <button style={{ flex:1, padding:"8px", borderRadius:8, background:"#0D9488", color:"#fff", border:"none", cursor:"pointer", fontSize:12, fontWeight:600 }}>Book appointment</button>
                <button style={{ padding:"8px 12px", borderRadius:8, background:"#F1F5F9", color:"#475569", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:5, fontSize:12 }}>
                  <MessageSquare size={13} /> WA
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StaffView() {
  return (
    <div style={{ padding:22 }}>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(268px,1fr))", gap:16 }}>
        {DOCTORS.map(d => (
          <div key={d.id} style={{ ...card, padding:0, overflow:"hidden" }}>
            <div style={{ background:d.color, padding:"22px 18px" }}>
              <div style={{ width:48, height:48, borderRadius:"50%", background:"rgba(255,255,255,0.18)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:700 }}>{d.initials}</div>
              <div style={{ marginTop:10, color:"#fff", fontSize:15, fontWeight:700 }}>{d.name}</div>
              <div style={{ color:"rgba(255,255,255,0.72)", fontSize:12, marginTop:2 }}>{d.specialty}</div>
            </div>
            <div style={{ padding:"14px 16px" }}>
              {[["HPCSA number",d.hpcsa],["Working days",d.days],["Phone",d.phone],["Today's load",`${APTS.filter(a=>a.doc===d.id).length} appointments`]].map(([l,v]) => (
                <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"6px 0", borderBottom:"1px solid #F8FAFC", fontSize:12 }}>
                  <span style={{ color:"#94A3B8" }}>{l}</span>
                  <span style={{ fontWeight:600, color:"#0F172A" }}>{v}</span>
                </div>
              ))}
              <div style={{ display:"flex", gap:8, marginTop:12 }}>
                <button style={{ flex:1, padding:"7px", borderRadius:8, background:d.light, color:d.color, border:`1px solid ${d.color}35`, cursor:"pointer", fontSize:12, fontWeight:600 }}>View schedule</button>
                <button style={{ padding:"7px 12px", borderRadius:8, background:"#F1F5F9", color:"#475569", border:"none", cursor:"pointer", fontSize:12 }}>Edit</button>
              </div>
            </div>
          </div>
        ))}
        <div style={{ ...card, border:"1.5px dashed #E2E8F0", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:200, cursor:"pointer", color:"#94A3B8" }}>
          <div style={{ width:40, height:40, borderRadius:"50%", background:"#F1F5F9", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:10 }}>
            <Plus size={20} color="#94A3B8" />
          </div>
          <div style={{ fontSize:13, fontWeight:600 }}>Add new doctor</div>
          <div style={{ fontSize:12, color:"#CBD5E1", marginTop:4 }}>or staff member</div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsView() {
  return (
    <div style={{ padding:22 }}>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(175px,1fr))", gap:12, marginBottom:18 }}>
        {[
          { label:"Total this month",  value:"284",      change:"+18 vs last month",    up:true,  color:"#0D9488", Icon:Activity    },
          { label:"No-show rate",      value:"5%",       change:"−9% vs last month",    up:true,  color:"#10B981", Icon:TrendingUp  },
          { label:"Cancellation rate", value:"7%",       change:"+2% vs last month",    up:false, color:"#F59E0B", Icon:AlertCircle },
          { label:"Revenue (MTD)",     value:"R 48 200", change:"+R 6 400 last month",  up:true,  color:"#7C3AED", Icon:DollarSign  },
        ].map(m => (
          <div key={m.label} style={{ ...card, borderLeft:`3px solid ${m.color}` }}>
            <span style={lbl}>{m.label}</span>
            <div style={{ fontSize:22, fontWeight:700, color:"#0F172A", margin:"6px 0 8px" }}>{m.value}</div>
            <div style={{ fontSize:12, fontWeight:600, color:m.up?"#10B981":"#EF4444" }}>{m.change}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
        <div style={card}>
          <div style={{ fontSize:13, fontWeight:700, color:"#0F172A", marginBottom:14 }}>Appointments this week</div>
          <ResponsiveContainer width="100%" height={188}>
            <BarChart data={WEEK_DATA} margin={{top:0,right:0,bottom:0,left:-22}}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="d" tick={{fontSize:10,fill:"#94A3B8"}} />
              <YAxis tick={{fontSize:10,fill:"#94A3B8"}} />
              <Tooltip contentStyle={{fontSize:11,borderRadius:8,border:"1px solid #E2E8F0"}} />
              <Bar dataKey="t" name="Total"    fill="#0D9488" radius={[4,4,0,0]} />
              <Bar dataKey="n" name="No-shows" fill="#FCA5A5" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={card}>
          <div style={{ fontSize:13, fontWeight:700, color:"#0F172A", marginBottom:14 }}>No-show rate — 8 week trend</div>
          <ResponsiveContainer width="100%" height={188}>
            <LineChart data={TREND_DATA} margin={{top:0,right:0,bottom:0,left:-22}}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="w" tick={{fontSize:10,fill:"#94A3B8"}} />
              <YAxis tick={{fontSize:10,fill:"#94A3B8"}} tickFormatter={v=>`${v}%`} />
              <Tooltip contentStyle={{fontSize:11,borderRadius:8,border:"1px solid #E2E8F0"}} formatter={v=>[`${v}%`,"No-show rate"]} />
              <Line type="monotone" dataKey="r" stroke="#0D9488" strokeWidth={2} dot={{fill:"#0D9488",r:3}} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ ...card, display:"grid", gridTemplateColumns:"auto 1fr", gap:24, alignItems:"center" }}>
        <div>
          <div style={{ fontSize:13, fontWeight:700, color:"#0F172A", marginBottom:12 }}>Appointment type breakdown</div>
          <ResponsiveContainer width={180} height={180}>
            <PieChart>
              <Pie data={APT_TYPES} dataKey="v" cx="50%" cy="50%" innerRadius={44} outerRadius={78} paddingAngle={3}>
                {APT_TYPES.map((t,i) => <Cell key={i} fill={t.c} />)}
              </Pie>
              <Tooltip contentStyle={{fontSize:11,borderRadius:8,border:"1px solid #E2E8F0"}} formatter={(v,n)=>[`${v}%`,n]} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div>
          {APT_TYPES.map(t => (
            <div key={t.n} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
              <div style={{ width:10, height:10, borderRadius:2, background:t.c, flexShrink:0 }} />
              <div style={{ flex:1, fontSize:13, color:"#475569" }}>{t.n}</div>
              <div style={{ fontWeight:700, color:"#0F172A", fontSize:14, minWidth:32, textAlign:"right" }}>{t.v}%</div>
              <div style={{ width:90, height:6, background:"#F1F5F9", borderRadius:99, overflow:"hidden" }}>
                <div style={{ width:`${t.v}%`, height:"100%", background:t.c, borderRadius:99 }} />
              </div>
            </div>
          ))}
          <button style={{ display:"flex", alignItems:"center", gap:6, marginTop:4, padding:"7px 14px", borderRadius:8, background:"#F1F5F9", border:"none", cursor:"pointer", fontSize:12, color:"#475569" }}>
            <Download size={12} /> Export PDF report
          </button>
        </div>
      </div>
    </div>
  );
}

function SettingsView() {
  const sections = [
    { title:"Practice profile",        desc:"Name, logo, address, business hours, public booking page URL" },
    { title:"Reminder configuration",  desc:"SMS and WhatsApp templates, send 24h and 1h before appointment" },
    { title:"Appointment types",       desc:"Consultation, follow-up, check-up — durations, colours, online booking" },
    { title:"Cancellation policy",     desc:"Minimum notice period and patient message for late cancellations" },
    { title:"PayFast payments",        desc:"Enable deposits, set deposit amounts per appointment type" },
    { title:"POPIA compliance tools",  desc:"Data retention, consent form editor, patient data export" },
    { title:"Integrations",            desc:"WhatsApp Business API, Google Calendar sync, future EHR connections" },
  ];
  return (
    <div style={{ padding:22 }}>
      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {sections.map(s => (
          <div key={s.title} style={{ ...card, display:"flex", alignItems:"center", gap:14, cursor:"pointer" }}>
            <div style={{ width:36, height:36, borderRadius:9, background:"#F1F5F9", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <Settings size={16} color="#64748B" />
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:600, color:"#0F172A" }}>{s.title}</div>
              <div style={{ fontSize:12, color:"#94A3B8", marginTop:3 }}>{s.desc}</div>
            </div>
            <ChevronRight size={15} color="#CBD5E1" />
          </div>
        ))}
      </div>
    </div>
  );
}

function NewApptModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ doctor:null, type:"", date:"", time:"", patient:"", phone:"" });
  const set = (k,v) => setForm(p => ({...p, [k]:v}));
  const selDoc = form.doctor ? getDoc(form.doctor) : null;

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:100 }}>
      <div style={{ background:"#fff", borderRadius:16, width:458, maxWidth:"92vw", overflow:"hidden", boxShadow:"0 24px 64px rgba(0,0,0,0.18)" }}>
        <div style={{ padding:"18px 22px", borderBottom:"1px solid #E2E8F0", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#0F172A" }}>New appointment</div>
            <div style={{ fontSize:11, color:"#94A3B8", marginTop:1 }}>Step {step} of 3</div>
          </div>
          <button onClick={onClose} style={{ background:"#F1F5F9", border:"none", borderRadius:7, width:28, height:28, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <X size={14} color="#64748B" />
          </button>
        </div>
        <div style={{ display:"flex", gap:6, padding:"10px 22px" }}>
          {[1,2,3].map(s => (
            <div key={s} style={{ flex:1, height:3, borderRadius:99, background:s<=step?"#0D9488":"#E2E8F0", transition:"background 0.3s" }} />
          ))}
        </div>
        <div style={{ padding:"8px 22px 22px" }}>
          {step === 1 && (
            <div>
              <div style={{ marginBottom:14 }}>
                <label style={{ fontSize:12, fontWeight:600, color:"#0F172A", display:"block", marginBottom:8 }}>Select doctor</label>
                {DOCTORS.map(d => (
                  <div key={d.id} onClick={()=>set("doctor",d.id)} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px", borderRadius:9, border:`1.5px solid ${form.doctor===d.id?d.color:"#E2E8F0"}`, marginBottom:7, cursor:"pointer", background:form.doctor===d.id?d.light:"transparent" }}>
                    <div style={{ width:30, height:30, borderRadius:"50%", background:d.color, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700 }}>{d.initials}</div>
                    <div>
                      <div style={{ fontSize:13, fontWeight:600, color:"#0F172A" }}>{d.name}</div>
                      <div style={{ fontSize:11, color:"#64748B" }}>{d.specialty}</div>
                    </div>
                    {form.doctor===d.id && <div style={{ marginLeft:"auto" }}><CheckCircle size={16} color={d.color} /></div>}
                  </div>
                ))}
              </div>
              <div>
                <label style={{ fontSize:12, fontWeight:600, color:"#0F172A", display:"block", marginBottom:8 }}>Appointment type</label>
                <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
                  {["Consultation","Follow-up","Check-up","Procedure"].map(t => (
                    <button key={t} onClick={()=>set("type",t)} style={{ padding:"6px 14px", borderRadius:99, border:`1.5px solid ${form.type===t?"#0D9488":"#E2E8F0"}`, background:form.type===t?"#CCFBF1":"transparent", color:form.type===t?"#0F766E":"#64748B", cursor:"pointer", fontSize:12, fontWeight:600 }}>{t}</button>
                  ))}
                </div>
              </div>
            </div>
          )}
          {step === 2 && (
            <div>
              <div style={{ marginBottom:14 }}>
                <label style={{ fontSize:12, fontWeight:600, color:"#0F172A", display:"block", marginBottom:7 }}>Date</label>
                <input type="date" value={form.date} onChange={e=>set("date",e.target.value)} style={{ width:"100%", padding:"9px 12px", borderRadius:8, border:"1px solid #E2E8F0", fontSize:13, color:"#0F172A", outline:"none", boxSizing:"border-box" }} />
              </div>
              <div>
                <label style={{ fontSize:12, fontWeight:600, color:"#0F172A", display:"block", marginBottom:8 }}>Available time slots</label>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:7 }}>
                  {["08:00","08:30","09:00","10:00","10:30","11:00","14:00","15:00"].map(t => (
                    <button key={t} onClick={()=>set("time",t)} style={{ padding:"8px 0", borderRadius:8, border:`1.5px solid ${form.time===t?"#0D9488":"#E2E8F0"}`, background:form.time===t?"#0D9488":"#F8FAFC", color:form.time===t?"#fff":"#475569", cursor:"pointer", fontSize:12, fontWeight:600 }}>{t}</button>
                  ))}
                </div>
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <div style={{ marginBottom:14 }}>
                <label style={{ fontSize:12, fontWeight:600, color:"#0F172A", display:"block", marginBottom:7 }}>Patient full name</label>
                <input placeholder="e.g. Thembi Chauke" value={form.patient} onChange={e=>set("patient",e.target.value)} style={{ width:"100%", padding:"9px 12px", borderRadius:8, border:"1px solid #E2E8F0", fontSize:13, color:"#0F172A", outline:"none", boxSizing:"border-box" }} />
              </div>
              <div style={{ marginBottom:14 }}>
                <label style={{ fontSize:12, fontWeight:600, color:"#0F172A", display:"block", marginBottom:7 }}>Phone (SMS/WhatsApp confirmation)</label>
                <input placeholder="e.g. 072 456 7890" value={form.phone} onChange={e=>set("phone",e.target.value)} style={{ width:"100%", padding:"9px 12px", borderRadius:8, border:"1px solid #E2E8F0", fontSize:13, color:"#0F172A", outline:"none", boxSizing:"border-box" }} />
              </div>
              <div style={{ background:"#F8FAFC", borderRadius:8, padding:"12px 14px" }}>
                <div style={{ fontWeight:700, color:"#0F172A", fontSize:12, marginBottom:8 }}>Booking summary</div>
                {[["Doctor",selDoc?.name||"—"],["Type",form.type||"—"],["Date & time",form.date&&form.time?`${form.date} at ${form.time}`:"—"],["Patient",form.patient||"—"],["Phone",form.phone||"—"]].map(([l,v]) => (
                  <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"4px 0", borderBottom:"1px solid #E2E8F0", fontSize:12 }}>
                    <span style={{ color:"#94A3B8" }}>{l}</span>
                    <span style={{ fontWeight:600, color:"#0F172A" }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:18 }}>
            <button onClick={()=>step>1?setStep(s=>s-1):onClose()} style={{ padding:"9px 18px", borderRadius:8, border:"1px solid #E2E8F0", background:"transparent", color:"#64748B", cursor:"pointer", fontSize:13 }}>
              {step>1?"← Back":"Cancel"}
            </button>
            <button onClick={()=>step<3?setStep(s=>s+1):(alert("✓ Appointment booked — WhatsApp confirmation sent."),onClose())} style={{ padding:"9px 22px", borderRadius:8, background:"#0D9488", color:"#fff", border:"none", cursor:"pointer", fontSize:13, fontWeight:600 }}>
              {step<3?"Continue →":"Confirm booking"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [view,      setView]      = useState("overview");
  const [apts,      setApts]      = useState(APTS);
  const [showModal, setShowModal] = useState(false);

  const checkin = id => setApts(p => p.map(a => a.id === id ? {...a, status:"checked-in"} : a));

  return (
    <div style={{ display:"flex", height:"100vh", background:"#F1F5F9", fontFamily:"system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif", fontSize:14, lineHeight:1.5 }}>
      <Sidebar active={view} set={setView} />
      <div style={{ flex:1, display:"flex", flexDirection:"column", minWidth:0, overflow:"hidden" }}>
        <TopBar active={view} onNew={() => setShowModal(true)} />
        <div style={{ flex:1, overflowY:"auto" }}>
          {view === "overview"     && <OverviewView     apts={apts} onCheckin={checkin} />}
          {view === "calendar"     && <CalendarView      apts={apts} />}
          {view === "appointments" && <AppointmentsView  apts={apts} setApts={setApts} />}
          {view === "patients"     && <PatientsView />}
          {view === "staff"        && <StaffView />}
          {view === "analytics"    && <AnalyticsView />}
          {view === "settings"     && <SettingsView />}
        </div>
      </div>
      {showModal && <NewApptModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
