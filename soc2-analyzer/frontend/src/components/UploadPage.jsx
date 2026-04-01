import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  UploadCloud, FileJson, ArrowRight, Shield, X, RefreshCw, Lock
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

// Minimal fade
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
    <div className="min-h-screen relative bg-[hsl(var(--col-bg))] text-[hsl(var(--col-text))] overflow-hidden selection:bg-[hsl(var(--col-primary)/0.3)]">
      
      {/* ── Ambient Noise Texture ── */}
      <div className="noise-bg" />

      {/* ── NAV ── */}
      <header className="relative z-50 max-w-6xl mx-auto px-6 h-14 flex items-center justify-between border-b border-[hsl(var(--col-border)/0.5)]">
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-[hsl(var(--col-text))]" />
          <span className="font-semibold tracking-tight text-[15px]">Pramanik</span>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <button onClick={onBack} className="text-[hsl(var(--col-muted))] hover:text-[hsl(var(--col-text))] transition-colors w-8 h-8 flex items-center justify-center rounded">
             <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* ── MAIN ── */}
      <main className="relative z-10 max-w-2xl mx-auto min-h-[calc(100vh-56px)] flex flex-col items-center justify-center p-6">
        
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-10">
          <h1 className="text-[32px] font-bold tracking-tight mb-3">
             Architecture Ingestion
          </h1>
          <p className="text-[15px] text-[hsl(var(--col-muted))]">
             Upload your infrastructure manifest for real-time compliance validation.
          </p>
        </motion.div>

        {/* ── THE FIELD ── */}
        <motion.div
           variants={fadeUp} initial="hidden" animate="visible"
           onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
           className={`relative w-full rounded-[8px] transition-all duration-300 overflow-hidden cursor-pointer flex flex-col items-center justify-center p-14 border-2 border-dashed
             ${file 
               ? 'bg-[hsl(var(--col-surface))] border-[hsl(var(--col-primary)/0.4)] shadow-[0_0_20px_0_hsl(var(--col-primary)/0.05)]' 
               : isDragActive 
                 ? 'bg-[hsl(var(--col-surface))] border-[hsl(var(--col-text)/0.5)]' 
                 : 'bg-[hsl(var(--col-bg))] border-[hsl(var(--col-border))] hover:border-[hsl(var(--col-text)/0.3)]'}`}
           onClick={() => !file && fileRef.current.click()}
        >
          <input type="file" ref={fileRef} hidden accept=".json" onChange={e => setFile(e.target.files[0])} />

          <AnimatePresence mode="wait">
            {!file ? (
              <motion.div key="empty" initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0 }} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-[6px] bg-[hsl(var(--col-surface))] flex items-center justify-center mb-4 border border-[hsl(var(--col-border))]">
                   <UploadCloud className="w-5 h-5 text-[hsl(var(--col-muted))]" />
                </div>
                <p className="font-semibold text-[14px] mb-1">Click to upload or drag and drop</p>
                <p className="text-[13px] text-[hsl(var(--col-muted))]">JSON manifests only (Max 5MB)</p>
              </motion.div>
            ) : (
              <motion.div key="file" initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }} className="flex flex-col items-center text-center w-full z-10">
                <div className="w-12 h-12 rounded-[6px] bg-[hsl(var(--col-primary)/0.1)] flex items-center justify-center mb-4 border border-[hsl(var(--col-primary)/0.2)]">
                  <FileJson className="w-5 h-5 text-[hsl(var(--col-primary))]" />
                </div>
                <h3 className="font-semibold text-[15px] truncate max-w-[400px] text-[hsl(var(--col-text))]">{file.name}</h3>
                <p className="text-[12px] font-mono text-[hsl(var(--col-muted))] mt-2">Ready for Analysis</p>
                
                <button onClick={(e) => { e.stopPropagation(); setFile(null); }} className="mt-8 text-[13px] font-medium text-[hsl(var(--col-muted))] hover:text-white transition-colors">
                  Remove File
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── THE ACTION ── */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="w-full mt-8 flex flex-col items-center">
           <AnimatePresence>
             {file && (
               <motion.button 
                 initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-10 }}
                 onClick={handleStart}
                 disabled={scanning}
                 className="btn-primary w-full max-w-[320px] group flex justify-center"
               >
                 {scanning ? 'Initializing...' : 'Run Audit'}
                 {!scanning && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
               </motion.button>
             )}
           </AnimatePresence>

           {!file && (
              <div className="flex items-center justify-center gap-6 mt-4">
                <div className="flex items-center gap-2 text-[12px] text-[hsl(var(--col-muted))] font-medium">
                  <Shield className="w-3.5 h-3.5" />
                  Read-only Analysis
                </div>
                <div className="flex items-center gap-2 text-[12px] text-[hsl(var(--col-muted))] font-medium">
                  <Lock className="w-3.5 h-3.5" />
                  Zero Analytics
                </div>
              </div>
           )}
        </motion.div>
      </main>

      {/* ── SCANNING MODAL ── */}
      <AnimatePresence>
        {scanning && (
          <motion.div 
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 z-[100] bg-[hsl(var(--col-bg)/0.95)] backdrop-blur-md flex flex-col items-center justify-center p-6"
          >
            <div className="max-w-[420px] w-full flex flex-col items-center text-center">
               <div className="w-12 h-12 flex items-center justify-center mb-8">
                  <RefreshCw className="w-6 h-6 text-[hsl(var(--col-primary))] animate-spin" />
               </div>

               <div className="w-full space-y-4 mb-8">
                  <div className="flex justify-between items-end mb-2">
                     <p className="text-[13px] font-medium text-[hsl(var(--col-muted))]">Analysis Progress</p>
                     <p className="text-[13px] font-mono font-medium text-[hsl(var(--col-text))]">
                        {Math.round(((scanStep + 1) / (steps.length + 1)) * 100)}%
                     </p>
                  </div>
                  <div className="h-1 w-full bg-[hsl(var(--col-border))] rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-[hsl(var(--col-primary))]" 
                      initial={{ width: 0 }}
                      animate={{ width: `${((scanStep + 1) / (steps.length + 1)) * 100}%` }}
                      transition={{ duration: 1.2, ease: "easeInOut" }}
                    />
                  </div>
               </div>

               <div className="h-12 w-full flex flex-col justify-center items-center">
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={scanStep}
                      initial={{ opacity:0, y:5 }} 
                      animate={{ opacity:1, y:0 }} 
                      exit={{ opacity:0, y:-5 }}
                      transition={{ duration: 0.3 }}
                      className="text-[14px] font-medium text-[hsl(var(--col-text))]"
                    >
                      {steps[scanStep] || "Finalizing Report..."}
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
