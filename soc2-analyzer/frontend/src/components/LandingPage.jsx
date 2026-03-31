import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, FileText, ShieldCheck, ChevronRight,
         Lock, BarChart3, Globe, CheckCircle, Layers } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import PramanikDiagram from "./PramanikDiagram";

// ─────────────────────────────────────────
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};
const rise = {
  hidden:  { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16,1,0.3,1] } },
};

export default function LandingPage({ onGetStarted }) {
  return (
    <div className="min-h-screen bg-[hsl(var(--col-bg))] text-[hsl(var(--col-text))] overflow-x-hidden">

      {/* ── ambient glows ── */}
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute -top-40 -left-32 w-[700px] h-[700px] rounded-full animate-breathe"
             style={{ background:"radial-gradient(circle, hsl(245 75% 55% / 0.08) 0%, transparent 70%)" }} />
        <div className="absolute top-1/2 -right-60 w-[500px] h-[500px] rounded-full animate-breathe"
             style={{ background:"radial-gradient(circle, hsl(265 65% 55% / 0.06) 0%, transparent 70%)" }} />
      </div>

      {/* ══ NAV ══ */}
      <header className="relative z-20 max-w-[1240px] mx-auto px-8 pt-7 pb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-[9px] flex items-center justify-center flex-shrink-0"
               style={{ background:"linear-gradient(135deg,hsl(245 75% 62%),hsl(265 65% 60%))", boxShadow:"0 2px 12px hsl(245 75% 62% / 0.3)" }}>
            <Shield className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-[17px] tracking-tight">Pramanik</span>
          <div className="tag tag-indigo ml-1 hidden sm:flex">Beta</div>
        </div>

        <nav className="hidden md:flex items-center gap-10 font-mono uppercase text-[10px] tracking-widest font-bold opacity-60">
          <a href="#features" className="hover:opacity-100 transition-opacity">Frameworks</a>
          <a href="#about"    className="hover:opacity-100 transition-opacity">Engine</a>
          <a href="#docs"     className="hover:opacity-100 transition-opacity">Docs</a>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button onClick={onGetStarted} className="btn-secondary hidden sm:flex py-2 px-4 text-[13px]">
            Sign In
          </button>
          <button onClick={onGetStarted} className="btn-primary py-2.5 px-5 text-[14px]">
            Get Started
          </button>
        </div>
      </header>

      {/* ══ HERO — 45/55 asymmetric (Enlarged Diagram) ══ */}
      <section className="relative z-10 max-w-[1240px] mx-auto px-8 pt-16 pb-10 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center">

        {/* Left — copy */}
        <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-2xl relative z-20">
          <motion.div variants={rise} className="mb-8 flex items-center gap-3">
            <span className="tag tag-indigo">
              <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--col-indigo))] animate-ping" />
              AI-Powered Compliance
            </span>
            <span className="tag tag-muted">v2.0 · Phase II Live</span>
          </motion.div>

          <motion.h1 variants={rise}
            className="font-display font-black leading-[1.04] tracking-[-0.035em] mb-7"
            style={{ fontSize:"clamp(44px,6.5vw,84px)" }}>
            Security audits,<br />
            done by <span className="grad-text">AI.</span>
          </motion.h1>

          <motion.p variants={rise}
            className="text-[17px] leading-relaxed mb-10 max-w-[500px]"
            style={{ color:"hsl(var(--col-sub))" }}>
            Upload your AWS config. Pramanik surfaces every compliance gap, scores across{" "}
            <strong style={{ color:"hsl(var(--col-text))", fontWeight:600 }}>SOC 2, ISO 27001 & HIPAA</strong>,
            and generates policy docs — in under 2 minutes.
          </motion.p>

          <motion.div variants={rise} className="flex flex-wrap gap-3 mb-12">
            <button onClick={onGetStarted}
              className="btn-primary text-[15px] px-8 py-4 group">
              Run Free Analysis
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button className="btn-secondary text-[14px] px-5 py-3">
              View Sample Report
              <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            </button>
          </motion.div>

          {/* Social Proof */}
          <motion.div variants={rise} className="flex items-center gap-4 -ml-1 mt-10 border-t border-[hsl(var(--col-border))/0.5] pt-8">
            <div className="flex -space-x-2">
              {["#6366f1","#8b5cf6","#10b981"].map((c,i) => (
                <div key={i} className="w-7 h-7 rounded-full border-2 border-[hsl(var(--col-bg))] flex items-center justify-center text-[10px] font-bold text-white shadow-xl"
                     style={{ background: c }}>
                  {["S","I","H"][i]}
                </div>
              ))}
            </div>
            <p className="text-[12px] opacity-50" style={{ color:"hsl(var(--col-muted))" }}>
              Active on 3 major compliance frameworks
            </p>
          </motion.div>
        </motion.div>

        {/* Right — diagram (ENLARGED) */}
        <motion.div
          initial={{ opacity:0, x:60, scale:0.95 }}
          animate={{ opacity:1, x:0, scale:1 }}
          transition={{ duration:0.9, delay:0.2, ease:[0.16,1,0.3,1] }}
          className="relative hidden lg:block"
        >
          {/* Floating annotation card — creates depth */}
          <div className="absolute -top-10 -left-4 z-20 glass rounded-2xl px-5 py-4 border border-white/10 shadow-2xl scale-110">
            <p className="font-mono text-[10px] text-[hsl(var(--col-indigo))] mb-0.5 font-bold uppercase tracking-widest">Analysis complete</p>
            <p className="text-[16px] font-black tracking-tight">Score: 78% <span className="text-emerald-400 font-bold ml-1">↑ 14pts</span></p>
          </div>

          <div className="relative transform scale-120 origin-center translate-x-4">
            {/* subtle glow behind SVG */}
            <div className="absolute inset-x-[-10%] inset-y-[-10%] rounded-full opacity-50"
                 style={{ background:"radial-gradient(circle at center, hsl(245 75% 55% / 0.12) 0%, transparent 70%)" }} />
            <PramanikDiagram />
          </div>

          {/* Bottom-right floating badge */}
          <div className="absolute -bottom-8 -right-4 z-20 glass rounded-xl px-4 py-3 shadow-2xl border border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-[13px] font-bold tracking-tight">No cloud access required</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══ METRICS STRIP ══ */}
      <section className="relative z-10 border-y border-[hsl(var(--col-border))/0.4] bg-white/[0.02]">
        <div className="max-w-[1240px] mx-auto px-8 py-6">
          <div className="flex flex-wrap items-center justify-between gap-10">
            {[
              { val:"8+",    label:"Critical controls checked", col:"indigo" },
              { val:"3x",    label:"Frameworks mapped", col:"violet" },
              { val:"1.2s",  label:"Avg. inference latency", col:"emerald" },
              { val:"100%",  label:"Private data handled", col:"indigo" },
            ].map((s,i) => (
              <div key={i} className="flex flex-col gap-0.5">
                <span className="font-display font-black text-[30px] tracking-tighter grad-text">{s.val}</span>
                <span className="text-[11px] font-mono uppercase tracking-widest opacity-40 font-bold">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FEATURES ══ */}
      <section id="features" className="relative z-10 max-w-[1240px] mx-auto px-8 py-32">
        <div className="mb-20">
          <p className="tag-indigo mb-6 inline-flex">Framework Core</p>
          <h2 className="font-display font-black text-[52px] tracking-tight leading-[1] mb-6">
            Compliance at <br/>the <span className="grad-text">speed of AI.</span>
          </h2>
          <p className="text-[17px] max-w-lg opacity-60 font-medium">
             Why wait weeks for a manual audit? Pramanik uses LLaMA-3 based reasoning to surface infrastructure gaps in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div whileHover={{ y:-4 }} className="surface rounded-3xl p-10 group relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
             <Zap className="w-10 h-10 text-[hsl(var(--col-indigo))] mb-10" />
             <h3 className="font-display font-bold text-[26px] tracking-tight mb-4">The Real-Time Engine</h3>
             <p className="text-[15px] leading-relaxed opacity-60 mb-8 max-w-sm">
                Powered by LLaMA-3 via Groq. Our engine parses raw JSON and understands complex dependency chains.
             </p>
             <div className="mt-4 flex items-center gap-10">
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest font-bold">Inference</span>
                  <span className="font-bold text-[14px]">780 t/sec</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest font-bold">Latency</span>
                  <span className="font-bold text-[14px]">0.02ms</span>
                </div>
             </div>
          </motion.div>

          <div className="flex flex-col gap-6">
             <div className="surface rounded-3xl p-8 flex-1 group hover:border-[hsl(var(--col-violet)/0.4)] transition-all">
                <Globe className="w-8 h-8 text-[hsl(var(--col-violet))] mb-6" />
                <h3 className="font-bold text-[20px] mb-2 tracking-tight">Multi-Protocol Layer</h3>
                <p className="text-[14px] opacity-60 leading-relaxed">
                   SOC 2, ISO 27001, and HIPAA scored simultaneously using a unified logic manifest.
                </p>
             </div>
             <div className="surface rounded-3xl p-8 flex-1 group hover:border-[hsl(var(--col-emerald)/0.4)] transition-all">
                <FileText className="w-8 h-8 text-[hsl(var(--col-emerald))] mb-6" />
                <h3 className="font-bold text-[20px] mb-2 tracking-tight">Automated Manifests</h3>
                <p className="text-[14px] opacity-60 leading-relaxed">
                   AI-generated audit documentation that links every control to specific resource evidence.
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="relative z-10 border-t border-[hsl(var(--col-border))/0.4] bg-[hsl(var(--col-bg))]">
        <div className="max-w-[1240px] mx-auto px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6 opacity-60">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[hsl(var(--col-indigo))]" />
            <span className="font-bold text-[14px] tracking-tight">Pramanik</span>
          </div>
          <p className="text-[12px] font-mono uppercase tracking-[0.2em] font-bold">
            Compliance Automated © 2026
          </p>
          <div className="flex gap-8 font-mono text-[10px] font-bold uppercase tracking-widest">
             <a href="#" className="hover:text-white transition-colors">Manifest</a>
             <a href="#" className="hover:text-white transition-colors">Nodes</a>
             <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
