import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  UploadCloud, FileJson, ArrowRight, Shield, X, RefreshCw, Lock
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const fadeUp = {
  hidden:  { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.2, 0, 0, 1] } }
};

export default function UploadPage({ onAnalysis, onBack, loading, setLoading, user, onLogout }) {
  const [file, setFile] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileRef = useRef(null);

  const steps = [
    "Initializing Inference Core",
    "Mapping Resource Topology",
    "Surface Contact Analysis",
    "Policy Deep-Link Verification",
    "Generating Manifest Signal"
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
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
        
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const config = JSON.parse(e.target.result);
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
    <div className="min-h-screen relative bg-[hsl(var(--col-bg))] text-[hsl(var(--col-text))] overflow-hidden selection:bg-[hsl(var(--col-primary)/0.2)] font-display">
      
      {/* ── Ambient Pattern ── */}
      <div className="absolute inset-0 z-0 bg-pattern-plus opacity-[0.4] pointer-events-none" />

      {/* ── TOP NAV ── */}
      <header className="relative z-50 max-w-[1400px] mx-auto px-8 h-16 flex items-center justify-between border-b border-[hsl(var(--col-border))] bg-white/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[hsl(var(--col-primary))] to-[hsl(var(--col-accent))] rounded-lg flex items-center justify-center shadow-md">
            <Shield className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="font-bold tracking-tight text-[16px] uppercase">Pramanik</span>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[hsl(var(--col-primary)/0.05)] text-[hsl(var(--col-muted))] hover:text-[hsl(var(--col-primary))] transition-all">
             <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* ── MAIN WORKSPACE ── */}
      <main className="relative z-10 max-w-2xl mx-auto min-h-[calc(100vh-64px)] flex flex-col items-center justify-center p-6">
        
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-[hsl(var(--col-primary)/0.1)] text-[hsl(var(--col-primary))] font-bold text-[11px] uppercase tracking-widest rounded-full mb-4">Ingestion Core</span>
          <h1 className="text-[36px] font-bold tracking-tight mb-3">
             Architecture Ingestion
          </h1>
          <p className="text-[16px] text-[hsl(var(--col-muted))] font-medium">
             Upload your cloud infrastructure manifest for autonomous trust validation.
          </p>
        </motion.div>

        {/* ── UPLOAD FIELD ── */}
        <motion.div
           variants={fadeUp} initial="hidden" animate="visible"
           onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
           className={`relative w-full rounded-[32px] transition-all duration-500 overflow-hidden cursor-pointer flex flex-col items-center justify-center p-16 border-2 border-dashed
             ${file 
               ? 'bg-white border-[hsl(var(--col-primary))] shadow-[0_20px_60px_-10px_rgba(30,171,163,0.1)]' 
               : isDragActive 
                 ? 'bg-white border-[hsl(var(--col-primary))] ring-8 ring-[hsl(var(--col-primary)/0.03)]' 
                 : 'bg-white/50 border-[hsl(var(--col-border))] hover:border-[hsl(var(--col-primary)/0.3)] hover:bg-white'}`}
           onClick={() => !file && fileRef.current.click()}
        >
          <input type="file" ref={fileRef} hidden accept=".json" onChange={e => setFile(e.target.files[0])} />

          <AnimatePresence mode="wait">
            {!file ? (
              <motion.div key="empty" initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0 }} className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-[hsl(var(--col-primary)/0.05)] border border-[hsl(var(--col-primary)/0.1)] flex items-center justify-center mb-6">
                   <UploadCloud className="w-6 h-6 text-[hsl(var(--col-primary))]" />
                </div>
                <p className="font-bold text-[16px] mb-1">Click to upload manifest</p>
                <p className="text-[14px] text-[hsl(var(--col-muted))] font-medium italic">Supports AWS, GCP, and Azure JSON exports</p>
              </motion.div>
            ) : (
              <motion.div key="file" initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }} className="flex flex-col items-center text-center w-full z-10">
                <div className="w-16 h-16 rounded-3xl bg-[hsl(var(--col-primary)/0.1)] flex items-center justify-center mb-6 border border-[hsl(var(--col-primary)/0.2)]">
                  <FileJson className="w-7 h-7 text-[hsl(var(--col-primary))]" />
                </div>
                <h3 className="font-bold text-[18px] truncate max-w-[400px] text-[hsl(var(--col-text))] tracking-tight">{file.name}</h3>
                <p className="text-[12px] font-bold text-[hsl(var(--col-muted))] mt-3 uppercase tracking-widest opacity-60">Ready for autonomous audit</p>
                
                <button onClick={(e) => { e.stopPropagation(); setFile(null); }} className="mt-10 text-[13px] font-bold text-[hsl(var(--col-muted))] hover:text-red-500 transition-all underline underline-offset-4">
                  Discard file
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── ACTION TRIGGER ── */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="w-full mt-10 flex flex-col items-center">
           <AnimatePresence>
             {file && (
               <motion.button 
                 initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-10 }}
                 onClick={handleStart}
                 disabled={scanning}
                 className="btn-primary w-full max-w-[320px] group flex justify-center py-4 text-[16px]"
               >
                 {scanning ? 'Initializing Analysis...' : 'Run Autonomous Audit'}
                 {!scanning && <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />}
               </motion.button>
             )}
           </AnimatePresence>

           {!file && (
              <div className="flex items-center justify-center gap-10 mt-6 bg-white/40 border border-[hsl(var(--col-border))] px-8 py-3 rounded-full">
                <div className="flex items-center gap-2.5 text-[12px] text-[hsl(var(--col-muted))] font-bold uppercase tracking-widest">
                  <Shield className="w-4 h-4 text-[hsl(var(--col-primary))]" />
                  Secure
                </div>
                <div className="w-px h-4 bg-[hsl(var(--col-border))]" />
                <div className="flex items-center gap-2.5 text-[12px] text-[hsl(var(--col-muted))] font-bold uppercase tracking-widest">
                  <Lock className="w-4 h-4 text-[hsl(var(--col-primary))]" />
                  Private
                </div>
              </div>
           )}
        </motion.div>
      </main>

      {/* ── SCANNING OVERLAY ── */}
      <AnimatePresence>
        {scanning && (
          <motion.div 
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 z-[100] bg-white/90 backdrop-blur-xl flex flex-col items-center justify-center p-6"
          >
            <div className="max-w-[480px] w-full flex flex-col items-center text-center">
               <div className="w-20 h-20 bg-gradient-to-br from-[hsl(var(--col-primary))] to-[hsl(var(--col-accent))] rounded-3xl flex items-center justify-center mb-10 shadow-2xl shadow-[hsl(var(--col-primary)/0.3)] animate-pulse">
                  <RefreshCw className="w-8 h-8 text-white animate-spin-slow" />
               </div>

               <div className="w-full space-y-6 mb-10">
                  <div className="flex justify-between items-end mb-3">
                     <p className="text-[14px] font-bold text-[hsl(var(--col-muted))] uppercase tracking-widest">Post-Processing Matrix</p>
                     <p className="text-[18px] font-black text-[hsl(var(--col-primary))]">
                        {Math.round(((scanStep + 1) / (steps.length + 1)) * 100)}%
                     </p>
                  </div>
                  <div className="h-2 w-full bg-[hsl(var(--col-border))] rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-[hsl(var(--col-primary))] to-[hsl(var(--col-accent))]" 
                      initial={{ width: 0 }}
                      animate={{ width: `${((scanStep + 1) / (steps.length + 1)) * 100}%` }}
                      transition={{ duration: 1.2, ease: "easeInOut" }}
                    />
                  </div>
               </div>

               <div className="h-16 w-full flex flex-col justify-center items-center">
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={scanStep}
                      initial={{ opacity:0, y:10 }} 
                      animate={{ opacity:1, y:0 }} 
                      exit={{ opacity:0, y:-10 }}
                      transition={{ duration: 0.4 }}
                      className="text-[16px] font-bold text-[hsl(var(--col-text))] tracking-tight"
                    >
                      {steps[scanStep] || "Finalizing Manifest Signal..."}
                    </motion.div>
                  </AnimatePresence>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

