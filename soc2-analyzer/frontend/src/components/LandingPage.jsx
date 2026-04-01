import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, FileText, ChevronRight, CheckCircle, Search, Menu, Lock, Database, Bot, FileSearch, Home, Layers } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import DotGrid from "./DotGrid";
import Aurora from "./Aurora";
import Dock from "./Dock";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";

export default function LandingPage({ onGetStarted }) {
  return (
    <div className="min-h-screen bg-[hsl(var(--col-bg))] text-[hsl(var(--col-text))] font-display selection:bg-[hsl(var(--col-primary)/0.2)]">

      {/* ══ NAV ══ */}
      <header className="absolute top-0 left-0 right-0 z-50">
        <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between text-[hsl(var(--col-text))]">
          <div className="flex items-center gap-3 w-[150px]">
            <div className="w-8 h-8 bg-gradient-to-br from-[hsl(var(--col-primary))] to-[hsl(var(--col-accent))] rounded flex items-center justify-center shadow-lg shadow-[hsl(var(--col-primary)/0.2)]">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold tracking-tight text-[20px] uppercase">Pramanik</span>
          </div>

          <div className="hidden lg:flex flex-1 justify-center relative z-20">
            <Dock
              items={[
                { icon: <Home size={22} />, label: 'Home', onClick: () => window.location.href = '#home' },
                { icon: <Layers size={22} />, label: 'Frameworks', onClick: () => window.location.href = '#frameworks' },
                { icon: <Database size={22} />, label: 'Platform', onClick: () => window.location.href = '#platform' },
                { icon: <FileText size={22} />, label: 'Resources', onClick: () => window.location.href = '#resources' },
                { icon: <Search size={22} />, label: 'Features', onClick: () => window.location.href = '#features' },
              ]}
              panelHeight={64}
              baseItemSize={48}
              magnification={70}
              distance={120}
            />
          </div>

          <div className="flex items-center gap-6 min-w-[200px] justify-end">
            <button onClick={onGetStarted} className="hidden md:block text-[15px] font-medium hover:text-[hsl(var(--col-primary))] transition-colors">
              Login
            </button>
            <button
              onClick={onGetStarted}
              className="btn-primary text-[14px]"
              style={{ padding: '0.7em 3em' }}
            >
              Book Demo
            </button>
            <button className="lg:hidden text-[hsl(var(--col-text))]">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* ══ HERO SECTION ══ */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-[hsl(var(--col-bg))] min-h-[90vh] flex flex-col items-center justify-center text-center border-b border-[hsl(var(--col-border))]">

        {/* Dynamic DotGrid Background */}
        <div className="absolute inset-0 pointer-events-auto z-0" style={{ maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)' }}>
          <DotGrid
            dotSize={4}
            gap={18}
            baseColor="#e5efeb"
            activeColor="#1eaba3"
            proximity={120}
            shockRadius={250}
            shockStrength={5}
            resistance={750}
            returnDuration={1.5}
          />
        </div>

        {/* Soft radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-full bg-[hsl(var(--col-primary))] rounded-full blur-[160px] opacity-[0.05] pointer-events-none" />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[hsl(var(--col-bg))] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 relative z-10 w-full flex flex-col items-center">

          <h1 className="text-[clamp(48px,7vw,88px)] font-bold leading-[1.05] tracking-tight mb-8">
            Trust doesn't wait for<br /> your next audit.<br />
            Neither does <span className="bg-clip-text text-transparent bg-gradient-to-r from-[hsl(var(--col-primary))] to-[hsl(var(--col-accent))]">Pramanik.</span>
          </h1>

          <p className="text-[18px] md:text-[20px] leading-[1.6] text-[hsl(var(--col-muted))] max-w-[800px] mb-12 font-medium">
            The world's first Autonomous Trust Platform. Pramanik detects change across your posture,
            determines what's at risk, and acts — across compliance, vendor risk, AI governance, and
            more — so your organization stays trustworthy without the operational chaos.
          </p>

          <div className="relative mb-20">
            <button onClick={onGetStarted} className="btn-primary py-4 px-10 text-[18px]">
              Book a demo
            </button>
            <div className="absolute -right-20 top-1/2 hidden md:block text-[hsl(var(--col-primary))] opacity-80">
              <svg width="60" height="40" viewBox="0 0 100 50" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4">
                <path d="M 0 25 Q 50 50 100 0" />
                <path d="M 0 25 L 15 15 M 0 25 L 15 35" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ══ TRUSTED BY LOGOS ══ */}
      <section className="relative bg-[hsl(var(--col-text))] border-b border-[hsl(var(--col-border))] py-12 overflow-hidden">
        {/* Contrasting Aurora Background Component */}
        <div className="absolute inset-0 z-0 opacity-50 mix-blend-screen pointer-events-none">
          <Aurora
            colorStops={["#1eaba3", "#A5E6D6", "#22c55e"]}
            blend={0.5}
            amplitude={1.2}
            speed={0.8}
          />
        </div>
        <div className="max-w-[1400px] mx-auto relative z-10 text-white">
          <p className="text-center text-[14px] font-medium text-white/70 mb-8 uppercase tracking-widest px-6">4+ fRAMEWROKS UNDER USE</p>

          <div className="relative flex w-full overflow-hidden" style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
            <div className="animate-marquee gap-32 items-center opacity-90 transition-all duration-700 w-max pr-32">

              {/* SET 1 */}
              <div className="text-2xl font-black italic text-gray-100 whitespace-nowrap">SOC 2</div>
              <div className="text-2xl font-bold text-teal-300 whitespace-nowrap">GDPR</div>
              <div className="text-2xl font-bold tracking-tighter text-gray-200 whitespace-nowrap">ISO 27001</div>
              <div className="text-2xl font-black uppercase text-white whitespace-nowrap">HIPAA</div>
              <div className="text-2xl font-bold text-emerald-300 whitespace-nowrap">NIST</div>
              <div className="text-2xl font-semibold text-gray-100 whitespace-nowrap">CCPA</div>
              <div className="text-2xl font-bold text-teal-300 whitespace-nowrap">PCI DSS</div>
              <div className="text-2xl font-black text-white whitespace-nowrap">DPDP</div>

              {/* SET 2 (Duplicate for Seamless Scroll) */}
              <div className="text-2xl font-black italic text-gray-100 whitespace-nowrap">SOC 2</div>
              <div className="text-2xl font-bold text-teal-300 whitespace-nowrap">GDPR</div>
              <div className="text-2xl font-bold tracking-tighter text-gray-200 whitespace-nowrap">ISO 27001</div>
              <div className="text-2xl font-black uppercase text-white whitespace-nowrap">HIPAA</div>
              <div className="text-2xl font-bold text-emerald-300 whitespace-nowrap">NIST</div>
              <div className="text-2xl font-semibold text-gray-100 whitespace-nowrap">CCPA</div>
              <div className="text-2xl font-bold text-teal-300 whitespace-nowrap">PCI DSS</div>
              <div className="text-2xl font-black text-white whitespace-nowrap">DPDP</div>

            </div>
          </div>
        </div>
      </section>

      {/* ══ STAGE OF TRUST SECTION ══ */}
      <section className="py-32 px-6 max-w-[1400px] mx-auto border-b border-[hsl(var(--col-border))]">
        <div className="text-center mb-24">
          <span className="inline-block px-3 py-1 bg-[hsl(var(--col-primary)/0.1)] text-[hsl(var(--col-primary))] font-bold text-[12px] uppercase tracking-widest rounded-full mb-6">The Challenge</span>
          <h2 className="text-[48px] md:text-[56px] font-bold tracking-tight">Built for every stage of <span className="bg-clip-text text-transparent bg-gradient-to-r from-[hsl(var(--col-primary))] to-[hsl(var(--col-accent))] italic">trust</span></h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start relative pb-32">

          {/* Left Side: Vertical Flowchart Timeline */}
          <div className="relative w-full">
            {/* Vertical Line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[hsl(var(--col-primary))] via-[hsl(var(--col-accent))] to-[hsl(var(--col-border))]" />

            {/* Card 1: Startups - Pastel Mint */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative pl-16 pb-16"
            >
              <div className="absolute left-[17px] top-6 w-[18px] h-[18px] rounded-full bg-[hsl(var(--col-accent))] ring-4 ring-[#d0f5e8]" />
              <div className="bg-[#d0f5e8] p-6 rounded-2xl">
                <span className="font-bold tracking-widest text-[10px] uppercase text-[hsl(var(--col-accent))]">Startups</span>
                <h4 className="text-[20px] font-bold mt-2 leading-tight text-[hsl(var(--col-text))]">Get audit-ready in weeks</h4>
                <p className="text-[13px] text-[hsl(var(--col-muted))] mt-2 leading-snug">Zero to SOC 2 with no dedicated team. AI scopes, maps controls, and closes gaps autonomously.</p>
                <div className="flex items-center gap-5 mt-4">
                  <div className="text-center"><span className="text-[20px] font-black text-[hsl(var(--col-accent))]">14</span><span className="text-[11px] block text-[hsl(var(--col-muted))]">Days Avg</span></div>
                  <div className="w-px h-8 bg-[hsl(var(--col-border))]" />
                  <div className="text-center"><span className="text-[20px] font-black text-[hsl(var(--col-accent))]">85%</span><span className="text-[11px] block text-[hsl(var(--col-muted))]">Automated</span></div>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Growing - Pastel Light Mint */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="relative pl-16 pb-16"
            >
              <div className="absolute left-[17px] top-6 w-[18px] h-[18px] rounded-full bg-[hsl(var(--col-primary))] ring-4 ring-[#e8faf5]" />
              <div className="bg-[#e8faf5] border border-[#c5f0e3] p-6 rounded-2xl">
                <span className="font-bold tracking-widest text-[10px] uppercase text-[hsl(var(--col-primary))]">Growing Companies</span>
                <h4 className="text-[20px] font-bold mt-2 leading-tight text-[hsl(var(--col-text))]">Trust ops on autopilot</h4>
                <p className="text-[13px] text-[hsl(var(--col-muted))] mt-2 leading-snug">Multi-framework compliance for scaling teams. Continuous monitoring across 1000+ controls.</p>
                <div className="flex items-center gap-3 mt-4">
                  <div className="bg-[hsl(var(--col-primary))/0.1] px-3 py-1.5 rounded-lg"><span className="text-[12px] font-bold text-[hsl(var(--col-primary))]">3+ Frameworks</span></div>
                  <div className="bg-[hsl(var(--col-accent))/0.1] px-3 py-1.5 rounded-lg"><span className="text-[12px] font-bold text-[hsl(var(--col-accent))]">∞ Integrations</span></div>
                </div>
              </div>
            </motion.div>

            {/* Card 3: Enterprises - Pastel Airy Mint */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              className="relative pl-16"
            >
              <div className="absolute left-[17px] top-6 w-[18px] h-[18px] rounded-full bg-[hsl(var(--col-muted))] ring-4 ring-[#eaf8f2]" />
              <div className="bg-[#eaf8f2] border border-[#c8f0df] p-6 rounded-2xl">
                <span className="font-bold tracking-widest text-[10px] uppercase text-[hsl(var(--col-muted))]">Enterprises</span>
                <h4 className="text-[20px] font-bold mt-2 leading-tight text-[hsl(var(--col-text))]">Defensible posture. Always.</h4>
                <p className="text-[13px] text-[hsl(var(--col-muted))] mt-2 leading-snug">Non-stop compliance across global infra. Custom frameworks, on-prem agents, 24/7 support.</p>
                <div className="flex items-center gap-2.5 mt-4">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--col-accent))] animate-pulse" />
                  <span className="text-[12px] font-semibold text-[hsl(var(--col-muted))]">Continuous Monitoring Active</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Detail Cards sliding from right */}
          <div className="relative w-full">

            {/* Card 1: Startups Detail - Light */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="pb-16"
            >
              <div className="bg-[#f0fdfa] border border-[#ccfbf1] p-8 rounded-2xl">
                <span className="inline-block px-3 py-1 bg-[hsl(var(--col-accent))/0.15] text-[hsl(var(--col-accent))] font-bold text-[12px] uppercase tracking-widest rounded-full mb-5">Startups</span>
                <h3 className="text-[28px] font-bold mb-4 tracking-tight text-[hsl(var(--col-text))]">Your first compliance operator.</h3>
                <p className="text-[15px] text-[hsl(var(--col-muted))] leading-[1.7] mb-6">
                  No one owns compliance at your startup. That's fine — until it isn't. Pramanik steps in as your compliance team: scopes your SOC 2, ISO 27001, or HIPAA program, connects to your systems, closes the gaps, and gets you to audit readiness.
                </p>
                <a href="#" className="font-semibold text-[hsl(var(--col-accent))] flex items-center gap-2 hover:gap-3 transition-all">Learn more <ArrowRight className="w-4 h-4" /></a>
              </div>
            </motion.div>

            {/* Card 2: Growing Detail - Dark */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="pb-16"
            >
              <div className="bg-[#1eaba3] p-8 rounded-2xl shadow-lg border border-[#1eaba3]/20">
                <span className="inline-block px-3 py-1 bg-white/20 text-white font-bold text-[12px] uppercase tracking-widest rounded-full mb-5">Growing Companies</span>
                <h3 className="text-[28px] font-bold tracking-tight mb-4 text-white">Trust ops on autopilot.</h3>
                <p className="text-[15px] text-white/90 leading-[1.7]">
                  You have a small security team working overtime. Empower them. Pramanik intelligently pulls evidence, continuously monitors thousands of controls, and acts as the automated brain behind your entire trust posture.
                </p>
              </div>
            </motion.div>

            {/* Card 3: Enterprises Detail - Darker */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            >
              <div className="bg-[hsl(var(--col-text))] p-8 rounded-2xl shadow-xl border border-white/10">
                <span className="inline-block px-3 py-1 bg-white/10 text-white/60 font-bold text-[12px] uppercase tracking-widest rounded-full mb-5">Enterprises</span>
                <h3 className="text-[28px] font-bold tracking-tight mb-4 text-white">A defensible trust posture. Always.</h3>
                <p className="text-[15px] text-white/70 leading-[1.7]">
                  Navigating intense regulatory pressure requires absolute visibility. Our Autonomous AI Inference Core ensures non-stop compliance visibility across your sprawling cloud infrastructure and multi-national vendor network without dropping a frame.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ REVENUE MODELS ══ */}
      <section className="py-24 px-6 bg-[hsl(var(--col-bg))] relative overflow-hidden border-b border-[hsl(var(--col-border))]">

        {/* LAYER 1: Live Green Architecture in the Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 1400 700" preserveAspectRatio="xMidYMid slice">
            {/* Architecture Nodes */}
            <circle cx="100" cy="100" r="6" fill="hsl(var(--col-accent))" opacity="0.7" />
            <circle cx="350" cy="80" r="8" fill="hsl(var(--col-accent))" opacity="0.7" />
            <circle cx="700" cy="160" r="10" fill="hsl(var(--col-accent))" opacity="0.7" />
            <circle cx="1050" cy="120" r="7" fill="hsl(var(--col-accent))" opacity="0.7" />
            <circle cx="1300" cy="80" r="6" fill="hsl(var(--col-accent))" opacity="0.7" />

            <circle cx="200" cy="350" r="10" fill="hsl(var(--col-accent))" opacity="0.6" />
            <circle cx="500" cy="320" r="12" fill="hsl(var(--col-accent))" opacity="0.6" />
            <circle cx="900" cy="380" r="9" fill="hsl(var(--col-accent))" opacity="0.6" />

            <circle cx="150" cy="550" r="7" fill="hsl(var(--col-accent))" opacity="0.7" />
            <circle cx="450" cy="600" r="9" fill="hsl(var(--col-accent))" opacity="0.7" />
            <circle cx="750" cy="560" r="6" fill="hsl(var(--col-accent))" opacity="0.7" />
            <circle cx="1100" cy="580" r="8" fill="hsl(var(--col-accent))" opacity="0.7" />
            <circle cx="1350" cy="620" r="5" fill="hsl(var(--col-accent))" opacity="0.7" />

            {/* Node Labels */}
            <text x="100" y="85" fill="hsl(var(--col-accent))" fontSize="9" fontFamily="monospace" opacity="0.5" textAnchor="middle">AWS</text>
            <text x="350" y="65" fill="hsl(var(--col-accent))" fontSize="9" fontFamily="monospace" opacity="0.5" textAnchor="middle">GCP</text>
            <text x="700" y="145" fill="hsl(var(--col-accent))" fontSize="11" fontFamily="monospace" opacity="0.5" textAnchor="middle">AI CORE</text>
            <text x="1050" y="105" fill="hsl(var(--col-accent))" fontSize="9" fontFamily="monospace" opacity="0.5" textAnchor="middle">AZURE</text>
            <text x="1300" y="65" fill="hsl(var(--col-accent))" fontSize="9" fontFamily="monospace" opacity="0.5" textAnchor="middle">OKTA</text>

            <text x="200" y="335" fill="hsl(var(--col-accent))" fontSize="10" fontFamily="monospace" opacity="0.4" textAnchor="middle">POLICIES</text>
            <text x="500" y="305" fill="hsl(var(--col-accent))" fontSize="10" fontFamily="monospace" opacity="0.4" textAnchor="middle">INFERENCE</text>
            <text x="900" y="365" fill="hsl(var(--col-accent))" fontSize="10" fontFamily="monospace" opacity="0.4" textAnchor="middle">COMPLIANCE</text>

            <text x="150" y="535" fill="hsl(var(--col-accent))" fontSize="9" fontFamily="monospace" opacity="0.5" textAnchor="middle">SOC 2</text>
            <text x="450" y="585" fill="hsl(var(--col-accent))" fontSize="9" fontFamily="monospace" opacity="0.5" textAnchor="middle">GDPR</text>
            <text x="750" y="545" fill="hsl(var(--col-accent))" fontSize="9" fontFamily="monospace" opacity="0.5" textAnchor="middle">ISO</text>
            <text x="1100" y="565" fill="hsl(var(--col-accent))" fontSize="9" fontFamily="monospace" opacity="0.5" textAnchor="middle">HIPAA</text>
            <text x="1350" y="605" fill="hsl(var(--col-accent))" fontSize="9" fontFamily="monospace" opacity="0.5" textAnchor="middle">NIST</text>

            {/* Static Connecting Tracks */}
            <path d="M 100 100 L 350 80 L 700 160 L 1050 120 L 1300 80" stroke="hsl(var(--col-accent))" strokeWidth="1" opacity="0.2" fill="none" />
            <path d="M 150 550 L 450 600 L 750 560 L 1100 580 L 1350 620" stroke="hsl(var(--col-accent))" strokeWidth="1" opacity="0.2" fill="none" />
            <path d="M 350 80 L 200 350" stroke="hsl(var(--col-accent))" strokeWidth="1" opacity="0.15" fill="none" />
            <path d="M 700 160 L 500 320" stroke="hsl(var(--col-accent))" strokeWidth="1" opacity="0.15" fill="none" />
            <path d="M 700 160 L 900 380" stroke="hsl(var(--col-accent))" strokeWidth="1" opacity="0.15" fill="none" />
            <path d="M 1050 120 L 900 380" stroke="hsl(var(--col-accent))" strokeWidth="1" opacity="0.15" fill="none" />
            <path d="M 200 350 L 500 320 L 900 380" stroke="hsl(var(--col-accent))" strokeWidth="1" opacity="0.2" fill="none" />
            <path d="M 200 350 L 150 550" stroke="hsl(var(--col-accent))" strokeWidth="1" opacity="0.15" fill="none" />
            <path d="M 500 320 L 450 600" stroke="hsl(var(--col-accent))" strokeWidth="1" opacity="0.15" fill="none" />
            <path d="M 900 380 L 750 560" stroke="hsl(var(--col-accent))" strokeWidth="1" opacity="0.15" fill="none" />
            <path d="M 900 380 L 1100 580" stroke="hsl(var(--col-accent))" strokeWidth="1" opacity="0.15" fill="none" />

            {/* Animated Data Flowing Through Architecture */}
            <motion.path d="M 100 100 L 350 80 L 700 160 L 1050 120 L 1300 80" stroke="hsl(var(--col-accent))" strokeWidth="2.5" fill="none" strokeDasharray="30 500" animate={{ strokeDashoffset: [0, -530] }} transition={{ repeat: Infinity, duration: 5, ease: "linear" }} />
            <motion.path d="M 150 550 L 450 600 L 750 560 L 1100 580 L 1350 620" stroke="hsl(var(--col-accent))" strokeWidth="2.5" fill="none" strokeDasharray="30 500" animate={{ strokeDashoffset: [0, -530] }} transition={{ repeat: Infinity, duration: 4.5, ease: "linear" }} />
            <motion.path d="M 350 80 L 200 350 L 500 320 L 900 380" stroke="hsl(var(--col-accent))" strokeWidth="2" fill="none" strokeDasharray="20 400" animate={{ strokeDashoffset: [0, -420] }} transition={{ repeat: Infinity, duration: 3.5, ease: "linear" }} />
            <motion.path d="M 700 160 L 500 320 L 450 600" stroke="hsl(var(--col-accent))" strokeWidth="2" fill="none" strokeDasharray="15 300" animate={{ strokeDashoffset: [0, -315] }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} />
            <motion.path d="M 900 380 L 1100 580" stroke="hsl(var(--col-accent))" strokeWidth="2" fill="none" strokeDasharray="10 200" animate={{ strokeDashoffset: [0, -210] }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} />
            <motion.path d="M 200 350 L 150 550" stroke="hsl(var(--col-accent))" strokeWidth="2" fill="none" strokeDasharray="10 200" animate={{ strokeDashoffset: [0, -210] }} transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }} />
          </svg>
        </div>

        {/* LAYER 2: White Glass Overlay - semi-transparent so architecture shows through */}
        <div className="absolute inset-0 z-[1] bg-white/70 backdrop-blur-sm pointer-events-none" />

        {/* LAYER 3: Content on top */}
        <div className="max-w-[1400px] mx-auto relative z-10">

          {/* Header - Merged directly into background */}
          <div className="relative text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-[hsl(var(--col-primary))/0.1] text-[hsl(var(--col-primary))] font-bold text-[12px] uppercase tracking-widest rounded-full mb-6">Pricing & Growth</span>
            <h2 className="text-[40px] md:text-[48px] font-bold text-[hsl(var(--col-text))] tracking-tight mb-4">Flexible Revenue Models</h2>
            <p className="text-[18px] text-[hsl(var(--col-muted))] max-w-2xl mx-auto leading-relaxed">Scale your compliance engine dynamically. Choose the subscription model that aligns perfectly with your immediate risk posture and audit timelines.</p>
          </div>

          {/* 4 Pastel Revenue Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {/* Model 1 */}
            <div className="bg-[#e8faf5] border border-[#c5f0e3] rounded-3xl p-8 hover:-translate-y-2 transition-transform text-[hsl(var(--col-text))]">
              <h3 className="text-[24px] font-bold mb-2">Starter</h3>
              <p className="text-[hsl(var(--col-muted))] text-[14px] mb-8 min-h-[40px]">Essential SOC 2 foundation for early-stage teams.</p>
              <div className="text-[36px] font-black tracking-tight mb-8">$499<span className="text-[16px] text-[hsl(var(--col-primary))] font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 text-[14px]">
                <li className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[hsl(var(--col-primary))]" /> 1 Framework (SOC 2)</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[hsl(var(--col-primary))]" /> 5 Cloud Integrations</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[hsl(var(--col-primary))]" /> Automated Evidence</li>
              </ul>
              <button className="w-full py-3 rounded-full bg-[hsl(var(--col-primary))] text-white font-bold transition-all hover:brightness-110">Start Free</button>
            </div>

            {/* Model 2 (Highlighted - Darker Pastel) */}
            <div className="bg-[#d0f5e8] border border-[#a0e8cc] rounded-3xl p-8 hover:-translate-y-2 transition-transform text-[hsl(var(--col-text))] relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[hsl(var(--col-accent))] text-white text-[10px] uppercase font-bold tracking-widest px-4 py-1 rounded-bl-xl">Most Popular</div>
              <h3 className="text-[24px] font-bold mb-2">Pro</h3>
              <p className="text-[hsl(var(--col-muted))] text-[14px] mb-8 min-h-[40px] font-medium">Multi-framework compliance for growing B2B companies.</p>
              <div className="text-[36px] font-black tracking-tight mb-8 text-[hsl(var(--col-accent))]">$999<span className="text-[16px] text-[hsl(var(--col-muted))] font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 text-[14px]">
                <li className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[hsl(var(--col-accent))]" /> 3 Frameworks Included</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[hsl(var(--col-accent))]" /> Unlimited Integrations</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[hsl(var(--col-accent))]" /> Security Questionnaires</li>
              </ul>
              <button className="w-full py-3 rounded-full bg-[hsl(var(--col-accent))] text-white font-bold transition-all hover:brightness-110">Go Pro</button>
            </div>

            {/* Model 3 */}
            <div className="bg-[#e5f7f3] border border-[#c0ede3] rounded-3xl p-8 hover:-translate-y-2 transition-transform text-[hsl(var(--col-text))]">
              <h3 className="text-[24px] font-bold mb-2">Growth</h3>
              <p className="text-[hsl(var(--col-muted))] text-[14px] mb-8 min-h-[40px]">Advanced workflows & AI governance for scaleups.</p>
              <div className="text-[36px] font-black tracking-tight mb-8">$2,499<span className="text-[16px] text-[hsl(var(--col-primary))] font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 text-[14px]">
                <li className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[hsl(var(--col-primary))]" /> AI Governance Inference</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[hsl(var(--col-primary))]" /> Vendor Risk Management</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[hsl(var(--col-primary))]" /> Continuous Gap Analysis</li>
              </ul>
              <button className="w-full py-3 rounded-full bg-[hsl(var(--col-primary))] text-white font-bold transition-all hover:brightness-110">Select Growth</button>
            </div>

            {/* Model 4 */}
            <div className="bg-[#eaf8f2] border border-[#c8f0df] rounded-3xl p-8 hover:-translate-y-2 transition-transform text-[hsl(var(--col-text))]">
              <h3 className="text-[24px] font-bold mb-2">Enterprise</h3>
              <p className="text-[hsl(var(--col-muted))] text-[14px] mb-8 min-h-[40px]">Custom deployment and dedicated compliance architects.</p>
              <div className="text-[32px] font-black tracking-tight mb-8 mt-2 text-[hsl(var(--col-primary))]">Custom</div>
              <ul className="space-y-4 mb-9 text-[14px]">
                <li className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[hsl(var(--col-primary))]" /> Custom Framework Uploads</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[hsl(var(--col-primary))]" /> On-Premise Agents</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-4 h-4 text-[hsl(var(--col-primary))]" /> 24/7 Priority Support</li>
              </ul>
              <button className="w-full py-3 rounded-full bg-[hsl(var(--col-primary))] text-white font-bold transition-all hover:brightness-110">Contact Sales</button>
            </div>
          </div>

        </div>
      </section>

      {/* ══ ARCHITECTURE / PLATFORM SECTION ══ */}
      <section className="py-24 px-6 bg-white relative">
        <div className="max-w-[1400px] mx-auto text-center">
          <span className="inline-block px-3 py-1 bg-[hsl(var(--col-primary)/0.1)] text-[hsl(var(--col-primary))] font-bold text-[12px] uppercase tracking-widest rounded-full mb-6">An Enterprise-Grade Engine</span>
          <h2 className="text-[40px] md:text-[48px] font-bold tracking-tight mb-12">One unified autonomous trust platform.</h2>

          <div className="flex flex-wrap justify-center gap-4 mb-20">
            <button className="bg-[hsl(var(--col-primary))] text-white font-semibold py-2 px-6 rounded-[8px] border border-transparent shadow-md">LLM Multi-Agent Evaluator</button>
            <button className="bg-white text-[hsl(var(--col-text))] font-medium py-2 px-6 rounded-[8px] border border-[hsl(var(--col-border))] hover:border-[hsl(var(--col-primary)/0.5)] transition-colors">Vector Knowledge Base</button>
            <button className="bg-white text-[hsl(var(--col-text))] font-medium py-2 px-6 rounded-[8px] border border-[hsl(var(--col-border))] hover:border-[hsl(var(--col-primary)/0.5)] transition-colors">Dynamic Policy Extraction</button>
            <button className="bg-white text-[hsl(var(--col-text))] font-medium py-2 px-6 rounded-[8px] border border-[hsl(var(--col-border))] hover:border-[hsl(var(--col-primary)/0.5)] transition-colors">Continuous Evidence Collection</button>
          </div>

          {/* Conceptual Architecture Graphic */}
          <div className="relative max-w-4xl mx-auto h-[450px] border border-[hsl(var(--col-border))] rounded-2xl bg-white overflow-hidden flex items-center justify-center p-8 bg-pattern-plus shadow-sm">

            <div className="flex w-full items-center justify-between relative z-10 px-4">
              {/* Inputs */}
              <div className="flex flex-col gap-10 w-1/4">
                <motion.div
                  whileHover={{ scale: 1.05, x: 5 }}
                  className="bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] border border-[hsl(var(--col-border))] flex items-center gap-4 cursor-pointer relative"
                >
                  <div className="absolute -left-3 inset-y-0 w-1 bg-gradient-to-b from-[hsl(var(--col-primary))] to-transparent rounded-full" />
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--col-primary)/0.1)] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-[hsl(var(--col-primary))]" />
                  </div>
                  <div>
                    <h5 className="text-[15px] font-bold text-[hsl(var(--col-text))] leading-tight">Raw Policies</h5>
                    <p className="text-[12px] text-[hsl(var(--col-muted))] font-medium mt-0.5">PDFs, CSVs</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05, x: 5 }}
                  className="bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] border border-[hsl(var(--col-border))] flex items-center gap-4 cursor-pointer relative"
                >
                  <div className="absolute -left-3 inset-y-0 w-1 bg-gradient-to-b from-[hsl(var(--col-accent))] to-transparent rounded-full" />
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--col-accent)/0.1)] flex items-center justify-center shrink-0">
                    <Database className="w-5 h-5 text-[hsl(var(--col-accent))]" />
                  </div>
                  <div>
                    <h5 className="text-[15px] font-bold text-[hsl(var(--col-text))] leading-tight">Cloud Logs</h5>
                    <p className="text-[12px] text-[hsl(var(--col-muted))] font-medium mt-0.5">AWS, GCP, Azure</p>
                  </div>
                </motion.div>
              </div>

              {/* Processing Core */}
              <div className="w-1/3 relative flex justify-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 bg-[hsl(var(--col-primary))] blur-3xl rounded-full"
                />

                <div className="relative z-10 p-[2px] rounded-3xl bg-gradient-to-tr from-[hsl(var(--col-primary))] via-[#6aeada] to-[hsl(var(--col-accent))] shadow-[0_8px_40px_rgb(30,171,163,0.3)] group cursor-crosshair">
                  <div className="bg-white p-8 rounded-[22px] flex flex-col items-center justify-center h-[180px] w-[180px] transition-transform duration-500 group-hover:scale-[0.98]">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-2 border border-dashed border-[hsl(var(--col-primary)/0.3)] rounded-full pointer-events-none"
                    />
                    <Bot className="w-14 h-14 text-[hsl(var(--col-primary))] mb-4 relative z-10" />
                    <h4 className="font-bold text-[18px] mb-1 relative z-10">AI Engine</h4>
                    <span className="text-[10px] text-[hsl(var(--col-accent))] bg-[hsl(var(--col-primary)/0.05)] px-2 py-0.5 rounded-full uppercase font-bold tracking-widest relative z-10">Inference Core</span>
                  </div>
                </div>
              </div>

              {/* Outputs */}
              <div className="flex flex-col gap-10 w-1/4">
                <motion.div
                  whileHover={{ scale: 1.05, x: -5 }}
                  className="bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] border border-[hsl(var(--col-border))] flex items-center gap-4 cursor-pointer relative"
                >
                  <div className="absolute -right-3 inset-y-0 w-1 bg-gradient-to-t from-[hsl(var(--col-accent))] to-transparent rounded-full" />
                  <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                    <Shield className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <h5 className="text-[15px] font-bold text-[hsl(var(--col-text))] leading-tight">Compliance State</h5>
                    <p className="text-[12px] text-emerald-600 font-bold mt-0.5 bg-emerald-50 px-2 py-0.5 rounded-full inline-block">100% Passing</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05, x: -5 }}
                  className="bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] border border-[hsl(var(--col-border))] flex items-center gap-4 cursor-pointer relative"
                >
                  <div className="absolute -right-3 inset-y-0 w-1 bg-gradient-to-t from-[hsl(var(--col-primary))] to-transparent rounded-full" />
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--col-primary)/0.1)] flex items-center justify-center shrink-0">
                    <FileSearch className="w-5 h-5 text-[hsl(var(--col-primary))]" />
                  </div>
                  <div>
                    <h5 className="text-[15px] font-bold text-[hsl(var(--col-text))] leading-tight">Gap Analysis</h5>
                    <p className="text-[12px] text-[hsl(var(--col-muted))] font-medium mt-0.5">Actionable Fixes</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Connecting Lines SVG (Data Flow) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
              {/* Static faint tracks */}
              <path d="M 240 130 C 320 130, 360 225, 410 225" fill="none" stroke="hsl(var(--col-primary))" strokeWidth="2" className="opacity-15" />
              <path d="M 240 320 C 320 320, 360 225, 410 225" fill="none" stroke="hsl(var(--col-accent))" strokeWidth="2" className="opacity-15" />

              <path d="M 480 225 C 530 225, 570 130, 650 130" fill="none" stroke="hsl(var(--col-accent))" strokeWidth="2" className="opacity-15" />
              <path d="M 480 225 C 530 225, 570 320, 650 320" fill="none" stroke="hsl(var(--col-primary))" strokeWidth="2" className="opacity-15" />

              {/* Animated flowing data dashed lines */}
              <motion.path
                d="M 240 130 C 320 130, 360 225, 410 225"
                fill="none" stroke="hsl(var(--col-primary))" strokeWidth="2"
                strokeDasharray="4 8"
                animate={{ strokeDashoffset: [-24, 0] }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <motion.path
                d="M 240 320 C 320 320, 360 225, 410 225"
                fill="none" stroke="hsl(var(--col-accent))" strokeWidth="2"
                strokeDasharray="4 8"
                animate={{ strokeDashoffset: [-24, 0] }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />

              <motion.path
                d="M 480 225 C 530 225, 570 130, 650 130"
                fill="none" stroke="hsl(var(--col-accent))" strokeWidth="2"
                strokeDasharray="4 8"
                animate={{ strokeDashoffset: [24, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
              <motion.path
                d="M 480 225 C 530 225, 570 320, 650 320"
                fill="none" stroke="hsl(var(--col-primary))" strokeWidth="2"
                strokeDasharray="4 8"
                animate={{ strokeDashoffset: [24, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
              />
            </svg>

          </div>
        </div>
      </section>

      {/* ══ FRAMEWORKS EXPANSION ══ */}
      <section className="py-32 bg-[hsl(var(--col-bg))] relative overflow-hidden border-t border-[hsl(var(--col-border))]">
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="max-w-2xl mb-16">
            <h2 className="text-[48px] font-bold tracking-tight mb-6">4+ Frameworks. And Counting.</h2>
            <p className="text-[18px] text-[hsl(var(--col-muted))] leading-relaxed mb-8">
              SOC 2, ISO 27001, HIPAA, GDPR, PCI DSS, and 4+ global standards. Upload any additional regulation or contract — Pramanik translates it into controls automatically.
            </p>
            <button className="btn-primary py-3.5 px-8 flex items-center gap-2">
              Learn more <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="h-[400px] w-full relative mt-20 hidden md:block rounded-2xl border border-[hsl(var(--col-border))] bg-white shadow-sm overflow-hidden">
            <div className="absolute inset-0 bg-pattern-plus opacity-30"></div>

            <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-48 h-48 border-2 border-dashed border-[hsl(var(--col-primary)/0.3)] rounded-full flex items-center justify-center bg-white z-20">
              <div className="w-32 h-32 bg-gradient-to-br from-[hsl(var(--col-primary))] to-[hsl(var(--col-accent))] rounded-2xl flex items-center justify-center shadow-[0_8px_30px_rgb(45,212,191,0.3)] flex-col text-white">
                <Shield className="w-12 h-12 mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Frameworks</span>
              </div>
            </div>

            <div className="absolute left-[35%] top-1/2 -translate-y-[1px] w-[50%] h-[2px] z-10">
              <svg width="100%" height="400" className="absolute top-1/2 -translate-y-1/2 overflow-visible">
                <path d="M 0 200 L 200 50" fill="none" stroke="hsl(var(--col-primary) / 0.4)" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M 0 200 L 200 350" fill="none" stroke="hsl(var(--col-primary) / 0.4)" strokeWidth="2" strokeDasharray="4 4" />
              </svg>
            </div>

            <div className="absolute right-[20%] top-[20%] w-24 h-24 bg-[hsl(var(--col-primary))] rounded-full flex flex-col items-center justify-center text-white font-bold text-center leading-tight shadow-lg z-20 hover:scale-110 transition-transform cursor-pointer">
              <span className="text-xl">SOC 2</span>
            </div>

            <div className="absolute right-[35%] top-[10%] w-20 h-20 bg-[hsl(var(--col-accent))] rounded-full flex flex-col items-center justify-center text-white font-bold text-center leading-tight shadow-md z-20 hover:scale-110 transition-transform cursor-pointer border-4 border-white">
              <span className="text-sm">ISO</span>
              <span className="text-xs">27001</span>
            </div>

            <div className="absolute right-[45%] top-[35%] w-20 h-20 bg-teal-400 rounded-full flex flex-col items-center justify-center text-white font-bold text-center leading-tight shadow-md z-20 hover:scale-110 transition-transform cursor-pointer border-4 border-white">
              <Shield className="w-4 h-4 mb-1" />
              <span className="text-xs">HIPAA</span>
            </div>

            <div className="absolute right-[30%] top-[45%] w-16 h-16 bg-emerald-600 rounded-full flex flex-col items-center justify-center text-white font-bold text-center leading-tight shadow-md z-20 hover:scale-110 transition-transform cursor-pointer border-2 border-white">
              <span className="text-lg">FR</span>
            </div>

            <div className="absolute right-[15%] top-[40%] w-[90px] h-[90px] bg-cyan-500 rounded-full flex flex-col items-center justify-center text-white font-bold text-center leading-tight shadow-md z-20 hover:scale-110 transition-transform cursor-pointer border-4 border-white">
              <span className="text-[10px]">AICPA</span>
              <span className="text-sm">SOC</span>
            </div>

            <div className="absolute right-[25%] bottom-[20%] w-20 h-20 bg-[hsl(var(--col-primary))] rounded-full flex flex-col items-center justify-center text-white font-bold text-center leading-tight shadow-md z-20 hover:scale-110 transition-transform cursor-pointer border-4 border-white">
              <span className="text-xs">NIST</span>
              <span className="text-xs">800-53</span>
            </div>

            <div className="absolute right-[40%] bottom-[30%] w-[70px] h-[70px] bg-slate-700 rounded-full flex flex-col items-center justify-center text-white font-bold text-center leading-tight shadow-md z-20 hover:scale-110 transition-transform cursor-pointer border-2 border-white">
              <Lock className="w-3 h-3 mb-1" />
              <span className="text-[10px]">CCPA</span>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="bg-white py-12 px-6 border-t border-[hsl(var(--col-border))]">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-[hsl(var(--col-primary))] to-[hsl(var(--col-accent))] flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-[18px] text-[hsl(var(--col-text))]">Pramanik</span>
          </div>
          <p className="text-[14px] text-[hsl(var(--col-muted))]">© 2026 Pramanik Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
