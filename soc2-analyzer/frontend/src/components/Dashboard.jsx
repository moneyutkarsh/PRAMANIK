import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Shield, AlertTriangle, CheckCircle2, 
  LogOut, ChevronRight, Zap, Globe, MoreHorizontal, LayoutGrid,
  RefreshCw
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

// Minimal fade animations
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
    <div className="min-h-screen bg-[hsl(var(--col-bg))] text-[hsl(var(--col-text))] pb-40 relative selection:bg-[hsl(var(--col-primary)/0.3)]">
      
      {/* ── Ambient Noise Texture ── */}
      <div className="noise-bg" />

      {/* ── TOP HEADER ── */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[hsl(var(--col-border)/0.5)] bg-[hsl(var(--col-bg)/0.8)] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-3">
               <Shield className="w-5 h-5 text-[hsl(var(--col-text))]" />
               <h2 className="font-semibold tracking-tight text-[15px]">Pramanik</h2>
             </div>
             
             {/* Destop Nav Tabs integrated into header */}
             <nav className="hidden md:flex items-center gap-1 ml-6 pl-6 border-l border-[hsl(var(--col-border))]">
               {navItems.map(item => (
                 <button
                   key={item.id}
                   onClick={() => setActiveTab(item.id)}
                   className={`px-3 py-1.5 rounded-[6px] text-[13px] font-medium transition-colors ${activeTab === item.id ? 'bg-[hsl(var(--col-surface))] text-[hsl(var(--col-text))]' : 'text-[hsl(var(--col-muted))] hover:text-[hsl(var(--col-text))]'}`}
                 >
                   {item.label}
                 </button>
               ))}
             </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 mr-4 text-[12px] font-mono text-[hsl(var(--col-muted))]">
               <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500"/> Core Active</span>
            </div>
            <ThemeToggle />
            <div className="w-px h-4 bg-[hsl(var(--col-border))]" />
            <div className="flex items-center gap-2">
               <div className="w-6 h-6 rounded-full bg-[hsl(var(--col-primary)/0.1)] border border-[hsl(var(--col-primary)/0.2)] flex items-center justify-center text-[10px] font-bold text-[hsl(var(--col-primary))] uppercase">
                  {userName.substring(0,1)}
               </div>
            </div>
            <button onClick={onLogout} className="text-[hsl(var(--col-muted))] hover:text-white transition-colors ml-2">
               <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* ── MAIN WORKSPACE ── */}
      <main className="max-w-7xl mx-auto px-6 pt-28">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-6">
          
          {/* Top KPI Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {/* Score Metric */}
             <motion.div variants={fadeUp} className="surface rounded-[8px] p-6 flex flex-col justify-between h-[160px] border border-[hsl(var(--col-border))] hover:border-[hsl(var(--col-primary)/0.3)] transition-colors">
                <p className="text-[13px] font-medium text-[hsl(var(--col-muted))] flex items-center justify-between">
                   System Compliance Score
                   <Shield className="w-4 h-4 opacity-50" />
                </p>
                <div className="flex items-end gap-3">
                   <h3 className="text-[48px] font-mono font-medium leading-[1] text-[hsl(var(--col-text))]">{score}</h3>
                   <span className="text-[16px] text-[hsl(var(--col-muted))] mb-1.5 px-2">/ 100</span>
                </div>
             </motion.div>

             {/* Vulnerability Metric */}
             <motion.div variants={fadeUp} className={`surface rounded-[8px] p-6 flex flex-col justify-between h-[160px] border transition-colors ${criticalGaps > 0 ? 'border-[hsl(var(--col-amber)/0.3)] hover:border-[hsl(var(--col-amber)/0.6)]' : 'border-[hsl(var(--col-emerald)/0.3)] hover:border-[hsl(var(--col-emerald)/0.6)]'}`}>
                <p className="text-[13px] font-medium text-[hsl(var(--col-muted))] flex items-center justify-between">
                   Critical Gaps Detected
                   {criticalGaps > 0 ? <AlertTriangle className="w-4 h-4 text-[hsl(var(--col-amber))]" /> : <CheckCircle2 className="w-4 h-4 text-[hsl(var(--col-emerald))]" />}
                </p>
                <div className="flex items-end gap-3">
                   <h3 className={`text-[48px] font-mono font-medium leading-[1] ${criticalGaps > 0 ? 'text-[hsl(var(--col-amber))]' : 'text-[hsl(var(--col-emerald))]'}`}>{criticalGaps}</h3>
                   <span className="text-[13px] text-[hsl(var(--col-muted))] mb-1.5 uppercase tracking-wide font-medium">Violations</span>
                </div>
             </motion.div>

             {/* Action Card */}
             <motion.div variants={fadeUp} className="surface rounded-[8px] p-6 flex flex-col justify-between h-[160px] border border-[hsl(var(--col-border))] bg-[hsl(var(--col-surface))]">
                <div className="space-y-1">
                   <p className="text-[15px] font-medium text-[hsl(var(--col-text))]">Manifest Synced</p>
                   <p className="text-[13px] text-[hsl(var(--col-muted))]">Last validated just now</p>
                </div>
                <div className="flex gap-3">
                   <button onClick={onReset} className="btn-primary flex-1 !py-2 text-[13px]">
                     <RefreshCw className="w-3.5 h-3.5 mr-1" /> Re-Scan
                   </button>
                   <button className="btn-secondary !py-2 px-3 text-[13px]">
                     Export
                   </button>
                </div>
             </motion.div>
          </div>

          {/* Matrix Row */}
          <motion.div variants={fadeUp} className="surface rounded-[8px] p-8 border border-[hsl(var(--col-border))] mt-8">
             <div className="flex items-center justify-between mb-8 pb-4 border-b border-[hsl(var(--col-border))]">
                <div>
                   <h2 className="text-[18px] font-bold text-[hsl(var(--col-text))]">Policy Matrix</h2>
                   <p className="text-[13px] text-[hsl(var(--col-muted))] mt-1">Status of individual policy frameworks</p>
                </div>
                <button className="text-[13px] font-medium text-[hsl(var(--col-primary))] hover:text-white transition-colors flex items-center gap-1">
                   View Full Report <ChevronRight className="w-4 h-4" />
                </button>
             </div>

             <div className="space-y-4">
                {[
                  { f:"SOC 2 Type II", t:"Identity Management", d:"AWS IAM & Root policy checks", s:"Optimal", c:"emerald" },
                  { f:"ISO 27001", t:"Network Security", d:"VPC Peering & SGR mapping", s:"Optimal", c:"emerald" },
                  { f:"HIPAA", t:"Storage Logic", d:"S3 Encryption-at-rest verification", s: criticalGaps > 0 ? "Flagged" : "Optimal", c: criticalGaps > 0 ? "amber" : "emerald" },
                ].map((row, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-[6px] hover:bg-[hsl(var(--col-surface))] border border-transparent hover:border-[hsl(var(--col-border))] transition-all group group/row">
                     <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                           <h4 className="font-semibold text-[15px] text-[hsl(var(--col-text))]">{row.t}</h4>
                           <span className="text-[11px] font-mono text-[hsl(var(--col-muted))] px-2 py-0.5 rounded bg-[hsl(var(--col-surface))] border border-[hsl(var(--col-border))]">
                             {row.f}
                           </span>
                        </div>
                        <p className="text-[13px] text-[hsl(var(--col-muted))]">{row.d}</p>
                     </div>
                     <div className="flex items-center gap-6 mt-4 sm:mt-0">
                        <div className="flex items-center gap-2">
                           <div className={`w-2 h-2 rounded-full ${row.c === 'emerald' ? 'bg-emerald-500' : 'bg-yellow-500'}`} />
                           <span className="text-[13px] font-medium text-[hsl(var(--col-text))]">{row.s}</span>
                        </div>
                        <button className="w-8 h-8 rounded shrink-0 flex items-center justify-center hover:bg-[hsl(var(--col-border))] text-[hsl(var(--col-muted))] hover:text-white transition-colors">
                           <MoreHorizontal className="w-4 h-4" />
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
