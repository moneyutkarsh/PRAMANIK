import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Shield, AlertTriangle, CheckCircle2, 
  LogOut, ChevronRight, Zap, Globe, MoreHorizontal, LayoutGrid,
  RefreshCw, ArrowRight
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const fadeUp = {
  hidden:  { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.2, 0, 0, 1] } }
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function Dashboard({ data, config, onReset, user, onLogout }) {
  const [activeTab, setActiveTab] = useState("overview");

  const score = data?.score || 92;
  const criticalGaps = data?.gaps || 2;
  const userName = user?.split('@')[0] || "Pratyush";

  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutGrid },
    { id: "audits", label: "Compliance", icon: Shield },
    { id: "engine", label: "Engine", icon: Zap },
    { id: "topology", label: "Topology", icon: Globe },
  ];

  return (
    <div className="min-h-screen bg-[hsl(var(--col-bg))] text-[hsl(var(--col-text))] pb-40 relative selection:bg-[hsl(var(--col-primary)/0.2)] font-display">
      
      {/* ── Ambient Pattern ── */}
      <div className="absolute inset-0 z-0 bg-pattern-plus opacity-[0.4] pointer-events-none" />

      {/* ── TOP HEADER ── */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[hsl(var(--col-border))] bg-white/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 bg-gradient-to-br from-[hsl(var(--col-primary))] to-[hsl(var(--col-accent))] rounded-lg flex items-center justify-center shadow-md">
                 <Shield className="w-4.5 h-4.5 text-white" />
               </div>
               <h2 className="font-bold tracking-tight text-[16px] uppercase">Pramanik</h2>
             </div>
             
             <nav className="hidden md:flex items-center gap-1 ml-6 pl-6 border-l border-[hsl(var(--col-border))]">
               {navItems.map(item => (
                 <button
                   key={item.id}
                   onClick={() => setActiveTab(item.id)}
                   className={`px-4 py-1.5 rounded-full text-[13px] font-bold transition-all ${activeTab === item.id ? 'bg-[hsl(var(--col-primary)/0.1)] text-[hsl(var(--col-primary))]' : 'text-[hsl(var(--col-muted))] hover:text-[hsl(var(--col-text))] hover:bg-[hsl(var(--col-primary)/0.03)]'}`}
                 >
                   {item.label}
                 </button>
               ))}
             </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 mr-4 text-[12px] font-bold text-[hsl(var(--col-accent))] bg-[hsl(var(--col-accent)/0.08)] px-3 py-1 rounded-full border border-[hsl(var(--col-accent)/0.1)]">
               <span className="w-2 h-2 rounded-full bg-[hsl(var(--col-accent))] animate-pulse"/> Core Active
            </div>
            <ThemeToggle />
            <div className="w-px h-5 bg-[hsl(var(--col-border))]" />
            <div className="flex items-center gap-3 pl-2 group cursor-pointer">
               <div className="w-8 h-8 rounded-full bg-[hsl(var(--col-primary)/0.1)] border border-[hsl(var(--col-primary)/0.2)] flex items-center justify-center text-[11px] font-black text-[hsl(var(--col-primary))] uppercase">
                  {userName.substring(0,1)}
               </div>
               <button onClick={onLogout} className="text-[hsl(var(--col-muted))] hover:text-[hsl(var(--col-primary))] transition-colors">
                 <LogOut className="w-4 h-4" />
               </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── MAIN WORKSPACE ── */}
      <main className="max-w-7xl mx-auto px-6 pt-32 relative z-10">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-8">
          
          <div className="flex items-end justify-between mb-2">
             <div>
               <h1 className="text-[32px] font-bold tracking-tighter">Welcome back, {userName}</h1>
               <p className="text-[14px] text-[hsl(var(--col-muted))] mt-1 font-medium italic opacity-80">Autonomous Trust Audit — {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
             </div>
             <button className="btn-primary py-2.5 px-6 text-[13px] flex items-center gap-2">
               New Audit <ArrowRight size={14} />
             </button>
          </div>

          {/* Top KPI Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {/* Score Metric */}
             <motion.div variants={fadeUp} className="surface-raise rounded-2xl p-7 flex flex-col justify-between h-[180px] hover:border-[hsl(var(--col-primary)/0.4)] transition-all">
                <p className="text-[12px] font-bold text-[hsl(var(--col-muted))] uppercase tracking-widest flex items-center justify-between">
                   System Trust Score
                   <Shield className="w-4 h-4 opacity-30 text-[hsl(var(--col-primary))]" />
                </p>
                <div className="flex items-end gap-3 mt-4">
                   <h3 className="text-[56px] font-black leading-[1] text-[hsl(var(--col-primary))]">{score}</h3>
                   <span className="text-[18px] text-[hsl(var(--col-muted))] mb-2 font-bold select-none opacity-40">/ 100</span>
                </div>
                <div className="w-full bg-[hsl(var(--col-border))] h-1.5 rounded-full mt-4 overflow-hidden">
                   <motion.div initial={{ width: 0 }} animate={{ width: `${score}%` }} transition={{ duration: 1, delay: 0.5 }} className="h-full bg-gradient-to-r from-[hsl(var(--col-primary))] to-[hsl(var(--col-accent))]" />
                </div>
             </motion.div>

             {/* Vulnerability Metric */}
             <motion.div variants={fadeUp} className={`surface-raise rounded-2xl p-7 flex flex-col justify-between h-[180px] border transition-all ${criticalGaps > 0 ? 'bg-[#fff5f5]/50 border-red-100' : 'bg-[#f0fdfa]/50 border-teal-100'}`}>
                <p className="text-[12px] font-bold text-[hsl(var(--col-muted))] uppercase tracking-widest flex items-center justify-between">
                   Critical Gaps
                   {criticalGaps > 0 ? <AlertTriangle className="w-4 h-4 text-red-500" /> : <CheckCircle2 className="w-4 h-4 text-[hsl(var(--col-accent))]" />}
                </p>
                <div className="flex items-end gap-3">
                   <h3 className={`text-[56px] font-black leading-[1] ${criticalGaps > 0 ? 'text-red-500' : 'text-[hsl(var(--col-accent))]'}`}>{criticalGaps}</h3>
                   <span className="text-[12px] text-[hsl(var(--col-muted))] mb-3 uppercase tracking-widest font-black opacity-40">Gaps Detected</span>
                </div>
                <p className={`text-[11px] font-bold ${criticalGaps > 0 ? 'text-red-400' : 'text-teal-500'}`}>
                   {criticalGaps > 0 ? 'Urgent attention required in 2 modules' : 'System posture is healthy'}
                </p>
             </motion.div>

             {/* Action Card */}
             <motion.div variants={fadeUp} className="surface-raise rounded-2xl p-7 flex flex-col justify-between h-[180px] bg-white">
                <div className="space-y-1">
                   <p className="text-[15px] font-bold text-[hsl(var(--col-text))]">Manifest Synced</p>
                   <p className="text-[13px] text-[hsl(var(--col-muted))] font-medium">Core validated 4 mins ago</p>
                </div>
                <div className="flex gap-3">
                   <button onClick={onReset} className="btn-primary flex-1 !py-3 text-[13px] rounded-xl">
                     <RefreshCw className="w-3.5 h-3.5 mr-1" /> Re-Scan
                   </button>
                   <button className="btn-secondary !py-3 px-4 text-[13px] rounded-xl">
                     Export
                   </button>
                </div>
             </motion.div>
          </div>

          {/* Matrix Row */}
          <motion.div variants={fadeUp} className="surface-raise rounded-3xl p-8 border border-[hsl(var(--col-border))] bg-white shadow-sm mt-8">
             <div className="flex items-center justify-between mb-10 pb-6 border-b border-[hsl(var(--col-border))]">
                <div>
                   <h2 className="text-[20px] font-bold text-[hsl(var(--col-text))] tracking-tight">Compliance Matrix</h2>
                   <p className="text-[13px] text-[hsl(var(--col-muted))] mt-1 font-medium">Real-time status of individual regulatory frameworks</p>
                </div>
                <button className="text-[13px] font-bold text-[hsl(var(--col-primary))] hover:brightness-90 transition-all flex items-center gap-1.5 bg-[hsl(var(--col-primary)/0.05)] px-4 py-2 rounded-full">
                   Full Report <ChevronRight className="w-4 h-4" />
                 </button>
             </div>

             <div className="space-y-5">
                {[
                  { f:"SOC 2 Type II", t:"Identity Management", d:"AWS IAM & Root policy checks", s:"Compliant", c:"emerald" },
                  { f:"ISO 27001", t:"Network Security", d:"VPC Peering & SGR mapping", s:"Compliant", c:"emerald" },
                  { f:"HIPAA", t:"Storage Logic", d:"S3 Encryption-at-rest verification", s: criticalGaps > 0 ? "Flagged" : "Compliant", c: criticalGaps > 0 ? "amber" : "emerald" },
                ].map((row, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl hover:bg-[hsl(var(--col-primary)/0.02)] border border-[hsl(var(--col-border))] transition-all group/row">
                     <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1.5">
                           <h4 className="font-bold text-[16px] text-[hsl(var(--col-text))]">{row.t}</h4>
                           <span className="text-[10px] font-mono font-bold text-[hsl(var(--col-primary))] px-2 py-0.5 rounded-md bg-[hsl(var(--col-primary)/0.08)] border border-[hsl(var(--col-primary)/0.1)]">
                             {row.f}
                           </span>
                        </div>
                        <p className="text-[13px] text-[hsl(var(--col-muted))] font-medium">{row.d}</p>
                     </div>
                     <div className="flex items-center gap-8 mt-5 sm:mt-0">
                        <div className="flex items-center gap-2.5">
                           <div className={`w-2.5 h-2.5 rounded-full ${row.c === 'emerald' ? 'bg-[hsl(var(--col-accent))] shadow-[0_0_10px_rgba(34,197,94,0.3)]' : 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.3)]'}`} />
                           <span className="text-[13px] font-bold text-[hsl(var(--col-text))] uppercase tracking-tight">{row.s}</span>
                        </div>
                        <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[hsl(var(--col-border))] text-[hsl(var(--col-muted))] hover:text-[hsl(var(--col-text))] transition-all border border-transparent hover:border-[hsl(var(--col-border))]">
                           <MoreHorizontal className="w-5 h-5" />
                        </button>
                     </div>
                   </div>
                ))}
             </div>
          </motion.div>

        </motion.div>
      </main>
    </div>
  );
}

