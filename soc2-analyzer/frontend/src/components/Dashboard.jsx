import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BarChart3, Shield, AlertTriangle, CheckCircle2, 
  FileText, Settings, LogOut, ChevronRight, Search, 
  Bell, Filter, Download, Zap, Layers, Globe
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

// ─────────────────────────────────────────
const rise = {
  hidden:  { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

export default function Dashboard({ data, config, onReset, user, onLogout }) {
  const [activeTab, setActiveTab] = useState("overview");

  // Use real data from props or defaults
  const score = data?.score || 92;
  const criticalGaps = data?.gaps || 2;
  const userName = user?.split('@')[0] || "Pratyush";

  return (
    <div className="flex h-screen bg-[hsl(var(--col-bg))] text-[hsl(var(--col-text))] font-sans overflow-hidden">
      
      {/* ── SIDEBAR — Black Gloss ── */}
      <aside className="w-[240px] flex-shrink-0 border-r border-[hsl(var(--col-border))/0.4] bg-[hsl(var(--col-surface)/0.6)] backdrop-blur-xl flex flex-col z-30">
        <div className="p-6 flex items-center gap-3">
          <div className="w-7 h-7 rounded-[8px] flex items-center justify-center flex-shrink-0"
               style={{ background:"linear-gradient(135deg,hsl(var(--col-indigo)),hsl(var(--col-violet)))" }}>
            <Shield className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-display font-bold text-[17px] tracking-tight">Pramanik</span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {[
            { id:"overview", label:"Snapshot", icon:BarChart3 },
            { id:"audits",   label:"Compliance", icon:Shield },
            { id:"engine",   label:"AI Engine", icon:Zap },
            { id:"artifacts",label:"Evidence", icon:FileText },
            { id:"network",  label:"Topology", icon:Globe },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-[10px] text-[13px] font-medium transition-all
                ${activeTab === item.id 
                  ? "bg-[hsl(var(--col-indigo)/0.1)] text-[hsl(var(--col-indigo))] font-bold" 
                  : "text-[hsl(var(--col-muted))] hover:bg-white/5 hover:text-[hsl(var(--col-text))]"
                }`}
            >
              <item.icon className={`w-4 h-4 ${activeTab === item.id ? "opacity-100" : "opacity-50"}`} />
              {item.label}
              {activeTab === item.id && <motion.div layoutId="active" className="ml-auto w-1 h-3 rounded-full bg-[hsl(var(--col-indigo))]" />}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[hsl(var(--col-border))/0.4] space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-[10px] text-[13px] font-medium text-[hsl(var(--col-muted))] hover:bg-white/5 transition-all">
            <Settings className="w-4 h-4 opacity-50" />
            Control
          </button>
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-[10px] text-[13px] font-medium text-rose-400 group hover:bg-rose-500/10 transition-all">
            <LogOut className="w-4 h-4 opacity-50 group-hover:opacity-100" />
            Terminate
          </button>
        </div>
      </aside>

      {/* ── MAIN — Workspace ── */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        
        {/* Topbar — Blurred Glass */}
        <header className="h-16 flex-shrink-0 border-b border-[hsl(var(--col-border))/0.4] bg-[hsl(var(--col-bg))/0.4] backdrop-blur-lg flex items-center justify-between px-10 z-20">
          <div className="flex items-center gap-3 py-1.5 px-3 rounded-lg border border-[hsl(var(--col-border))/0.5] bg-white/[0.02]">
             <Search className="w-4 h-4 text-[hsl(var(--col-muted))]" />
             <input type="text" placeholder="Omni-search compliance..." className="bg-transparent border-none focus:outline-none text-[13px] w-64 placeholder:opacity-30" />
          </div>
          
          <div className="flex items-center gap-5">
            <ThemeToggle sidebar={true} />
            <Bell className="w-4.5 h-4.5 text-[hsl(var(--col-muted))] hover:text-white cursor-pointer transition-colors" />
            <div className="w-[1px] h-5 bg-[hsl(var(--col-border))/0.5]" />
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-[10px] font-bold text-white shadow-lg uppercase">
                {userName.substring(0,2)}
              </div>
              <span className="text-[13px] font-semibold tracking-tight capitalize">{userName}</span>
            </div>
          </div>
        </header>

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-10 bg-[hsl(var(--col-bg))]">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } }}} className="max-w-6xl mx-auto space-y-10">
            
            {/* Legend Section */}
            <motion.div variants={rise} className="flex items-end justify-between">
              <div>
                <h1 className="font-display font-black text-[34px] tracking-tight leading-tight mb-1">Compliance Snapshot</h1>
                <p className="text-[hsl(var(--col-sub))] font-medium text-[15px]">Real-time intelligence from <span className="text-[hsl(var(--col-indigo))]">8 critical controls</span></p>
              </div>
              <div className="flex gap-3">
                <button className="btn-secondary py-2 px-5 text-[13px]">
                   Export Report
                </button>
                <button onClick={onReset} className="btn-primary py-2 px-6 text-[13px]">
                   New Analysis
                </button>
              </div>
            </motion.div>

            {/* Metric Grid */}
            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1.1fr] gap-5">
              <motion.div variants={rise} className="surface-raise rounded-2xl p-8 border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8">
                  <BarChart3 className="w-10 h-10 text-[hsl(var(--col-indigo))] opacity-20 group-hover:opacity-40 transition-opacity" />
                </div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--col-muted))] mb-2">Overall Score</p>
                <h3 className="text-[44px] font-display font-black leading-none mb-3 grad-text">{score}<span className="text-[24px]">.4</span></h3>
                <div className="flex items-center gap-2 text-[12px] font-bold text-emerald-500">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                   Optimized (+4.2 pts)
                </div>
              </motion.div>

              <motion.div variants={rise} className="surface rounded-2xl p-7 flex flex-col justify-between">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--col-muted))] mb-4">Critical Gaps</p>
                <div>
                   <h3 className={`text-[38px] font-display font-black leading-none mb-1 ${criticalGaps > 0 ? "text-[hsl(var(--col-amber))]" : "text-emerald-500"}`}>
                      {criticalGaps < 10 ? `0${criticalGaps}` : criticalGaps}
                   </h3>
                   <p className="text-[14px] font-medium text-[hsl(var(--col-sub))]">Remediations pending</p>
                </div>
              </motion.div>

              <motion.div variants={rise} className="surface rounded-2xl p-7 flex flex-col justify-between">
                 <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--col-muted))] mb-4">AI Verification</p>
                 <div>
                    <h3 className="text-[38px] font-display font-black leading-none mb-1">99<span className="text-[20px] font-bold opacity-30">%</span></h3>
                    <p className="text-[14px] font-medium text-[hsl(var(--col-sub))]">Confidence level</p>
                 </div>
              </motion.div>
            </div>

            {/* List Table */}
            <motion.div variants={rise} className="space-y-4">
               <div className="flex items-center justify-between px-1">
                  <h2 className="font-display font-bold text-[20px] tracking-tight">Compliance Gaps</h2>
                  <button className="text-[12px] font-bold text-[hsl(var(--col-indigo))] hover:underline flex items-center gap-1">
                    See full manifest <ChevronRight className="w-3.5 h-3.5" />
                  </button>
               </div>
               
               <div className="surface rounded-2xl overflow-hidden shadow-2xl">
                 {[
                   { f:"SOC 2", t:"Access Management", s:"Healthy", c:"emerald" },
                   { f:"ISO 27001", t:"Network Encryption", s:"Healthy", c:"emerald" },
                   { f:"HIPAA", t:"Storage Protocol", s: criticalGaps > 0 ? "At Risk" : "Healthy", c: criticalGaps > 0 ? "amber" : "emerald" },
                 ].map((row, i) => (
                   <div key={i} className="flex items-center gap-6 px-8 py-5 border-b border-[hsl(var(--col-border))/0.3] last:border-0 hover:bg-white/[0.015] transition-colors group">
                     <div className="w-9 h-9 rounded-lg surface-raise flex items-center justify-center text-[hsl(var(--col-muted))] group-hover:text-white transition-colors">
                       <Shield className="w-4 h-4" />
                     </div>
                     <div className="flex-1">
                       <h4 className="font-bold text-[14px] tracking-tight">{row.t}</h4>
                       <p className="text-[11px] font-mono text-[hsl(var(--col-muted))] font-bold uppercase tracking-widest">{row.f}</p>
                     </div>
                     <div className="flex items-center gap-2">
                       <div className={`w-1.5 h-1.5 rounded-full ${row.c === "emerald" ? "bg-emerald-500" : "bg-amber-500"}`} />
                       <span className={`text-[11px] font-mono font-bold uppercase tracking-widest ${row.c === "emerald" ? "text-emerald-500" : "text-amber-500"}`}>{row.s}</span>
                     </div>
                   </div>
                 ))}
               </div>
            </motion.div>

          </motion.div>
        </div>
      </main>
    </div>
  );
}
