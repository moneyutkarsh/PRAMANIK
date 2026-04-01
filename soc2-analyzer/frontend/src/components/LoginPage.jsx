import { motion } from "framer-motion";
import { Shield, ArrowRight, Lock, Mail, ChevronLeft } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function LoginPage({ onLogin, onBack }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value || "user@pramanik.ai";
    onLogin(email);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-[hsl(var(--col-bg))] text-[hsl(var(--col-text))] font-sans overflow-hidden p-6 selection:bg-[hsl(var(--col-indigo)/0.3)]">
      
      {/* ── ATMOSPHERIC BACKGROUND ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[80vw] h-[80vw] rounded-full blur-[120px] opacity-20 animate-breathe"
             style={{ background:"radial-gradient(circle, hsl(var(--col-indigo)/0.3) 0%, transparent 70%)" }} />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full blur-[100px] opacity-10 animate-breathe"
             style={{ background:"radial-gradient(circle, hsl(var(--col-coral)/0.2) 0%, transparent 70%)" }} />
      </div>

      {/* ── TOP NAV ── */}
      <nav className="absolute top-0 inset-x-0 z-20 max-w-[1400px] mx-auto px-8 py-8 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto cursor-pointer" onClick={onBack}>
          <div className="w-8 h-8 rounded-[9px] flex items-center justify-center flex-shrink-0"
               style={{ background:"linear-gradient(135deg,hsl(var(--col-indigo)),hsl(var(--col-coral)))" }}>
            <Shield className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-[18px] tracking-tight">Pramanik</span>
        </div>
        <div className="flex items-center gap-4 pointer-events-auto">
          {onBack && (
            <button onClick={onBack} className="p-2 rounded-full hover:bg-white/5 transition-colors opacity-40 hover:opacity-100">
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          <ThemeToggle />
        </div>
      </nav>

      {/* ── CENTRAL FROSTED SLAB ── */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[460px] glass rounded-[40px] p-12 md:p-16 overflow-hidden md:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.6)]"
      >
        <div className="relative z-10">
          <div className="text-center mb-12">
            <h2 className="font-display font-black text-[42px] tracking-tighter leading-tight mb-4">
              Access <span className="grad-text">Vault.</span>
            </h2>
            <p className="text-[14px] font-medium opacity-40 uppercase tracking-[0.15em] font-mono">Restricted Personnel Only</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2 group">
              <label className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] opacity-30 ml-1 transition-opacity group-focus-within:opacity-100">Identity</label>
              <div className="relative">
                <input 
                  name="email"
                  type="email" 
                  placeholder="you@pramanik.ai"
                  required
                  className="w-full bg-transparent border-b border-[hsl(var(--col-border))] pb-4 text-[18px] font-display focus:outline-none focus:border-[hsl(var(--col-indigo))] transition-all placeholder:opacity-10"
                />
              </div>
            </div>

            <div className="space-y-2 group">
              <label className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] opacity-30 ml-1 transition-opacity group-focus-within:opacity-100">Passkey</label>
              <div className="relative">
                <input 
                  name="password"
                  type="password" 
                  placeholder="••••••••"
                  required
                  className="w-full bg-transparent border-b border-[hsl(var(--col-border))] pb-4 text-[18px] font-mono focus:outline-none focus:border-[hsl(var(--col-indigo))] transition-all placeholder:opacity-10"
                />
              </div>
            </div>

            <div className="pt-6">
              <button type="submit" className="btn-primary w-full group relative">
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Open Subsystem
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            </div>
          </form>

          <div className="mt-12 flex items-center justify-center gap-8 opacity-20 grayscale scroll-reveal">
             <div className="h-px flex-1 bg-[hsl(var(--col-border))]" />
             <p className="text-[9px] font-mono font-bold uppercase tracking-widest whitespace-nowrap">AES-256 Protocol active</p>
             <div className="h-px flex-1 bg-[hsl(var(--col-border))]" />
          </div>
        </div>

        {/* Interior highlight flare */}
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-white/5 rounded-full blur-[60px] pointer-events-none" />
      </motion.div>

    </div>
  );
}
