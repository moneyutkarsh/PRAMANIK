import { motion } from "framer-motion";
import { Shield, ArrowRight, Lock, Mail, Globe, Zap, CheckCircle, ChevronLeft } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function LoginPage({ onLogin, onBack }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value || "user@pramanik.ai";
    onLogin(email);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-[1fr_minmax(420px,520px)] bg-[hsl(var(--col-bg))] text-[hsl(var(--col-text))] font-sans selection:bg-[hsl(var(--col-indigo)/0.3)]">
      
      {/* ── LEFT — Branding Canvas ── */}
      <section className="relative hidden lg:flex flex-col justify-between p-16 overflow-hidden border-r border-[hsl(var(--col-border))/0.4]">
        {/* Abstract Background */}
        <div className="absolute inset-0 -z-10 bg-[hsl(var(--col-surface)/0.4)]">
           <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-10"
                style={{ background:"radial-gradient(circle, hsl(var(--col-indigo)/0.2) 0%, transparent 70%)" }} />
           <div className="absolute bottom-[-5%] left-[-5%] w-[300px] h-[300px] rounded-full opacity-10"
                style={{ background:"radial-gradient(circle, hsl(var(--col-violet)/0.2) 0%, transparent 70%)" }} />
        </div>

        <div>
          <div className="flex items-center gap-3 mb-16">
            <div className="w-8 h-8 rounded-[9px] flex items-center justify-center flex-shrink-0"
                 style={{ background:"linear-gradient(135deg,hsl(var(--col-indigo)),hsl(var(--col-violet)))" }}>
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-[18px] tracking-tight">Pramanik</span>
          </div>

          <motion.div initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.8, ease:"easeOut" }}>
            <h1 className="font-display font-black text-[64px] leading-[0.95] tracking-[-0.04em] mb-10">
               Compliance <br/> <span className="grad-text">Reimagined.</span>
            </h1>
            <p className="text-[17px] max-w-sm font-medium opacity-60 leading-relaxed">
               Access the world's first AI-powered evidence collector and compliance manifest manager.
            </p>
          </motion.div>
        </div>

        <div className="space-y-4">
           {[
             { label:"LLaMA-3.3 Core", icon:Zap, col:"indigo" },
             { label:"ISO 27001 Prepared", icon:Globe, col:"violet" },
             { label:"Vault Secured", icon:Lock, col:"emerald" },
           ].map((badge, i) => (
             <div key={i} className="flex items-center gap-3 py-2 px-3.5 rounded-xl bg-white/[0.03] border border-white/5 w-fit shadow-sm">
                <badge.icon className={`w-3.5 h-3.5 text-[hsl(var(--col-${badge.col}))]`} />
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest opacity-80">{badge.label}</span>
             </div>
           ))}
        </div>
      </section>

      {/* ── RIGHT — Form ── */}
      <main className="flex flex-col items-center justify-center p-8 sm:p-20 relative bg-[hsl(var(--col-bg))]">
        <div className="absolute top-8 right-8 flex items-center gap-4">
           {onBack && (
             <button onClick={onBack} className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors" title="Go Back">
                <ChevronLeft className="w-4 h-4" />
             </button>
           )}
           <ThemeToggle />
        </div>

        <motion.div initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }} transition={{ duration:0.6, delay:0.2 }} className="w-full max-w-[340px] flex flex-col items-center">
          
          <div className="w-14 h-14 rounded-2xl surface-raise flex items-center justify-center mb-8 text-[hsl(var(--col-indigo))] shadow-xl">
            <Lock className="w-6 h-6" />
          </div>

          <div className="text-center mb-10">
            <h2 className="font-display font-black text-[32px] tracking-tight leading-tight mb-2">Sign In</h2>
            <p className="text-[14px] font-medium opacity-40">Analyse your infrastructure manifest</p>
          </div>

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            <div className="space-y-1.5">
              <label className="font-mono text-[10px] font-bold uppercase tracking-widest opacity-60 ml-1">Identity</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[hsl(var(--col-muted))] group-focus-within:text-[hsl(var(--col-indigo))] transition-colors" />
                <input 
                  name="email"
                  type="email" 
                  placeholder="you@pramanik.ai"
                  className="w-full bg-white/[0.03] border border-[hsl(var(--col-border))] rounded-xl pl-11 pr-4 py-3.5 text-[14px] focus:outline-none focus:border-[hsl(var(--col-indigo)/0.5)] focus:ring-4 focus:ring-[hsl(var(--col-indigo)/0.05)] transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-[10px] font-bold uppercase tracking-widest opacity-60 ml-1">Passkey</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[hsl(var(--col-muted))] group-focus-within:text-[hsl(var(--col-indigo))] transition-colors" />
                <input 
                  name="password"
                  type="password" 
                  placeholder="••••••••"
                  className="w-full bg-white/[0.03] border border-[hsl(var(--col-border))] rounded-xl pl-11 pr-4 py-3.5 text-[14px] focus:outline-none focus:border-[hsl(var(--col-indigo)/0.5)] focus:ring-4 focus:ring-[hsl(var(--col-indigo)/0.05)] transition-all font-mono"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary w-full py-4 mt-4 font-mono uppercase tracking-[0.2em] text-[11px] font-bold group shadow-2xl">
               Access Vault
               <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </form>

          <p className="mt-10 text-[11px] font-mono font-bold uppercase tracking-widest opacity-20 text-center">
             Restricted Enterprise Data Channel
          </p>
        </motion.div>
      </main>
    </div>
  );
}
