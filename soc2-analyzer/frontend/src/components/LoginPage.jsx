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
    <div className="min-h-screen relative flex items-center justify-center bg-[hsl(var(--col-bg))] text-[hsl(var(--col-text))] font-display overflow-hidden p-6 selection:bg-[hsl(var(--col-primary)/0.2)]">
      
      {/* ── ATMOSPHERIC BACKGROUND ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[80vw] h-[80vw] rounded-full blur-[120px] opacity-[0.08] animate-pulse"
             style={{ background:"radial-gradient(circle, hsl(var(--col-primary)) 0%, transparent 70%)" }} />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full blur-[100px] opacity-[0.05] animate-pulse"
             style={{ background:"radial-gradient(circle, hsl(var(--col-accent)) 0%, transparent 70%)" }} />
      </div>

      {/* ── TOP NAV ── */}
      <nav className="absolute top-0 inset-x-0 z-20 max-w-[1400px] mx-auto px-8 py-10 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto cursor-pointer" onClick={onBack}>
          <div className="w-9 h-9 bg-gradient-to-br from-[hsl(var(--col-primary))] to-[hsl(var(--col-accent))] rounded-[10px] flex items-center justify-center shadow-lg shadow-[hsl(var(--col-primary)/0.2)]">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-[20px] tracking-tight uppercase">Pramanik</span>
        </div>
        <div className="flex items-center gap-4 pointer-events-auto">
          {onBack && (
            <button onClick={onBack} className="p-2.5 rounded-full hover:bg-[hsl(var(--col-primary)/0.05)] transition-colors text-[hsl(var(--col-muted))]">
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          <ThemeToggle />
        </div>
      </nav>

      {/* ── CENTRAL FROSTED SLAB ── */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[480px] glass rounded-[44px] p-12 md:p-16 overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.06)] border border-white/40"
      >
        <div className="relative z-10">
          <div className="text-center mb-12">
            <h2 className="font-bold text-[42px] tracking-tight leading-tight mb-4">
              Access <span className="bg-clip-text text-transparent bg-gradient-to-r from-[hsl(var(--col-primary))] to-[hsl(var(--col-accent))]">Vault.</span>
            </h2>
            <p className="text-[12px] font-bold text-[hsl(var(--col-muted))] uppercase tracking-[0.2em] font-mono">Restricted Personnel Only</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2 group">
              <label className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[hsl(var(--col-muted))] ml-1">Identity</label>
              <div className="relative">
                <input 
                  name="email"
                  type="email" 
                  placeholder="you@pramanik.ai"
                  required
                  className="w-full bg-white/40 border-b-2 border-[hsl(var(--col-border))] pb-4 text-[18px] font-medium focus:outline-none focus:border-[hsl(var(--col-primary))] transition-all placeholder:text-[hsl(var(--col-muted)/0.3)]"
                />
              </div>
            </div>

            <div className="space-y-2 group">
              <label className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[hsl(var(--col-muted))] ml-1">Passkey</label>
              <div className="relative">
                <input 
                  name="password"
                  type="password" 
                  placeholder="••••••••"
                  required
                  className="w-full bg-white/40 border-b-2 border-[hsl(var(--col-border))] pb-4 text-[18px] font-mono focus:outline-none focus:border-[hsl(var(--col-primary))] transition-all placeholder:text-[hsl(var(--col-muted)/0.3)]"
                />
              </div>
            </div>

            <div className="pt-6">
              <button type="submit" className="btn-primary w-full group relative py-4">
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Open Subsystem
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            </div>
          </form>

          <div className="mt-12 flex items-center justify-center gap-6 opacity-30">
             <div className="h-px flex-1 bg-[hsl(var(--col-border))]" />
             <p className="text-[9px] font-mono font-bold uppercase tracking-[0.2em] whitespace-nowrap">AES-256 Protocol active</p>
             <div className="h-px flex-1 bg-[hsl(var(--col-border))]" />
          </div>
        </div>

        {/* Interior highlight flare */}
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-[hsl(var(--col-primary)/0.04)] rounded-full blur-[60px] pointer-events-none" />
      </motion.div>

    </div>
  );
}
