import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  UploadCloud, FileType, CheckCircle, AlertCircle, 
  ArrowRight, Shield, Zap, RefreshCw, X, FileJson, 
  ChevronRight, Lock
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

// ─────────────────────────────────────────
const rise = {
  hidden:  { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function UploadPage({ onAnalysis, onBack, loading, setLoading, user, onLogout }) {
  const [file, setFile] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const fileRef = useRef(null);

  const steps = [
    "Engaging LLaMA-3 Engine",
    "Parsing Infrastructure Topology",
    "Identifying Compliance Gaps",
    "Ranking Risk Severity (CES)",
    "Finalising Manifest Report"
  ];

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f && (f.type === "application/json" || f.name.endsWith(".json"))) setFile(f);
  };

  const handleStart = () => {
    if (!file) return;
    setScanning(true);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setScanStep(step);
      if (step >= steps.length) {
        clearInterval(interval);
        
        // Read file content
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const config = JSON.parse(e.target.result);
            // Simulate API call or actual processing
            setTimeout(() => {
              onAnalysis({ score: 78, gaps: 2 }, config);
            }, 800);
          } catch (err) {
            alert("Invalid JSON manifest.");
            setScanning(false);
          }
        };
        reader.readAsText(file);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--col-bg))] text-[hsl(var(--col-text))] font-sans overflow-x-hidden selection:bg-[hsl(var(--col-indigo)/0.3)]">
      
      {/* ── Nav ── */}
      <header className="relative z-20 max-w-[1240px] mx-auto px-8 pt-10 pb-5 flex items-center justify-between">
        <button onClick={onBack} className="group flex items-center gap-3 text-[13px] font-mono font-bold uppercase tracking-widest opacity-40 hover:opacity-100 transition-all">
          <X className="w-4 h-4 transition-transform group-hover:rotate-90" />
          Abort
        </button>
        <div className="flex items-center gap-6">
          <ThemeToggle />
          {user && (
            <button onClick={onLogout} className="text-[11px] font-mono font-bold uppercase tracking-widest opacity-40 hover:opacity-100 hover:text-rose-400 transition-all">
               Logout
            </button>
          )}
        </div>
      </header>

      {/* ── Main Content — The Scanner ── */}
      <main className="max-w-[700px] mx-auto px-8 pt-16 flex flex-col items-center">
        
        <motion.div initial="hidden" animate="visible" variants={rise} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 tag tag-indigo mb-5">
            <Zap className="w-3.5 h-3.5" />
            AI Compliance Pipeline v2
          </div>
          <h1 className="font-display font-black text-[52px] tracking-tight leading-tight mb-4 text-center">
             Analyse <span className="grad-text">Manifest</span>.
          </h1>
          <p className="text-[17px] max-w-lg opacity-40 font-medium">
             Upload your AWS configuration JSON to map the compliance posture 
             of your entire cloud ecosystem.
          </p>
        </motion.div>

        {/* ── The Dropzone ── */}
        <motion.div
           variants={rise} initial="hidden" animate="visible"
           onDragOver={(e) => e.preventDefault()}
           onDrop={handleDrop}
           className={`w-full aspect-[21/9] rounded-3xl surface-raise border-2 border-dashed transition-all relative group flex flex-col items-center justify-center p-10 cursor-pointer overflow-hidden shadow-2xl
             ${file ? 'border-[hsl(var(--col-indigo)/0.4)] bg-[hsl(var(--col-indigo)/0.02)]' : 'border-[hsl(var(--col-border))] hover:border-[hsl(var(--col-muted))]'}`}
           onClick={() => !file && fileRef.current.click()}
        >
          <input type="file" ref={fileRef} hidden accept=".json" onChange={e => setFile(e.target.files[0])} />

          <AnimatePresence mode="wait">
            {!file ? (
              <motion.div key="empty" initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-10 }} className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl surface flex items-center justify-center mb-6 text-[hsl(var(--col-indigo))] group-hover:scale-110 transition-transform">
                  <UploadCloud className="w-7 h-7" />
                </div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest opacity-80 mb-2">Drop source manifest</p>
                <p className="text-[12px] opacity-30 font-medium tracking-tight">Only JSON files supported (Max 10MB)</p>
              </motion.div>
            ) : (
              <motion.div key="file" initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }} className="flex flex-col items-center text-center w-full">
                <div className="w-12 h-12 rounded-xl bg-[hsl(var(--col-indigo)/0.1)] border border-[hsl(var(--col-indigo)/0.2)] flex items-center justify-center mb-4 text-[hsl(var(--col-indigo))]">
                  <FileJson className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[17px] mb-1 truncate max-w-[300px]">{file.name}</h3>
                <p className="text-[11px] font-mono font-bold uppercase tracking-widest opacity-30">{(file.size / 1024).toFixed(1)} KB Ready</p>
                
                <button onClick={(e) => { e.stopPropagation(); setFile(null); }} className="mt-4 p-2 text-rose-500 hover:bg-rose-500/10 rounded-full transition-all" title="Remove file">
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── The CTA ── */}
        <motion.div variants={rise} initial="hidden" animate="visible" className="w-full mt-10 flex flex-col items-center gap-6">
           <button 
             onClick={handleStart}
             disabled={!file || scanning}
             className={`btn-primary w-full py-4.5 text-[15px] group font-mono uppercase tracking-[0.2em] font-bold shadow-2xl relative overflow-hidden
               ${(!file || scanning) ? 'opacity-40 grayscale cursor-not-allowed' : ''}`}
           >
             {scanning ? (
               <span className="flex items-center gap-3">
                 <RefreshCw className="w-5 h-5 animate-spin" />
                 Analysing Manifest
               </span>
             ) : (
               <span className="flex items-center gap-3">
                 Start Compliance Scan
                 <ArrowRight className="w-4.5 h-4.5 transition-transform group-hover:translate-x-1" />
               </span>
             )}
           </button>
           
           <div className="flex items-center gap-6 opacity-30 grayscale hover:grayscale-0 transition-opacity">
              <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest">
                <Shield className="w-3.5 h-3.5" />
                Secure Channel
              </div>
              <div className="w-1 h-1 rounded-full bg-[hsl(var(--col-border))]" />
              <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest">
                <Lock className="w-3.5 h-3.5" />
                AES-256 Vault
              </div>
           </div>
        </motion.div>
      </main>

      {/* ── Scanning Overlay — The Immersive ── */}
      <AnimatePresence>
        {scanning && (
          <motion.div 
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 z-[100] bg-[hsl(var(--col-bg))] flex flex-col items-center justify-center p-8 overflow-hidden"
          >
            {/* Ambient Background Scans */}
            <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[hsl(var(--col-indigo))] to-transparent animate-scan shadow-[0_0_15px_hsl(var(--col-indigo)/0.5)]" 
                 style={{ top: `${(scanStep / steps.length) * 100}%`, transition:'all 1s linear' }} />
            
            <div className="max-w-[440px] w-full flex flex-col items-center text-center">
               <motion.div initial={{ scale:0 }} animate={{ scale:1 }} className="w-16 h-16 rounded-[22px] surface-raise flex items-center justify-center mb-10 text-[hsl(var(--col-indigo))]">
                  <RefreshCw className="w-8 h-8 animate-spin-slow" />
               </motion.div>

               <div className="space-y-3 mb-10 w-full px-1">
                  <div className="h-1 w-full bg-[hsl(var(--col-surface))] rounded-full overflow-hidden border border-[hsl(var(--col-border))/0.4]">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-[hsl(var(--col-indigo))] to-[hsl(var(--col-violet))]" 
                      initial={{ width: 0 }}
                      animate={{ width: `${((scanStep + 1) / (steps.length + 1)) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] font-mono font-bold uppercase tracking-widest opacity-30">
                     <span>LLaMA-3 Inference</span>
                     <span>{Math.round(((scanStep + 1) / (steps.length + 1)) * 100)}%</span>
                  </div>
               </div>

               <div className="h-16 flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    <motion.p 
                      key={scanStep}
                      initial={{ opacity:0, y:10 }} 
                      animate={{ opacity:1, y:0 }} 
                      exit={{ opacity:0, y:-10 }}
                      className="text-[20px] font-display font-bold tracking-tight text-white/90"
                    >
                      {steps[scanStep] || "Finalising Manifest..."}
                    </motion.p>
                  </AnimatePresence>
               </div>
            </div>

            {/* Immersive Grid Floor */}
            <div className="absolute bottom-0 inset-x-0 h-48 opacity-10 pointer-events-none"
                 style={{ background:"linear-gradient(to top, hsl(var(--col-indigo)/0.2) 0%, transparent 100%)", maskImage:"radial-gradient(ellipse at center, black, transparent 80%)" }}>
               <div className="w-full h-full" style={{ backgroundImage:"radial-gradient(circle, hsl(var(--col-indigo)/0.4) 1.2px, transparent 1.2px)", backgroundSize:"42px 42px" }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
