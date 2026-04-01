import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, FileText, ChevronRight, CheckCircle, Search, Menu, Lock, Database, Bot, FileSearch, Home, Layers } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import DotGrid from "./DotGrid";
import Aurora from "./Aurora";
import Dock from "./Dock";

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
          <p className="text-center text-[14px] font-medium text-white/70 mb-8 uppercase tracking-widest px-6">200+ fRAMEWROKS UNDER USE</p>

          <div className="relative flex w-full overflow-hidden" style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
            <div className="animate-marquee gap-32 items-center opacity-90 transition-all duration-700 w-max pr-32">

              {/* SET 1 */}
              <div className="text-2xl font-black italic text-gray-100 whitespace-nowrap">whatfix</div>
              <div className="text-2xl font-bold text-teal-300 whitespace-nowrap">synaptics</div>
              <div className="text-2xl font-bold tracking-tighter text-gray-200 whitespace-nowrap">SmartWinnr</div>
              <div className="text-2xl font-black uppercase text-white whitespace-nowrap">wework</div>
              <div className="text-2xl font-bold text-emerald-300 whitespace-nowrap">ANACONDA</div>
              <div className="text-2xl font-semibold text-gray-100 whitespace-nowrap">DOCSUMO</div>
              <div className="text-2xl font-bold text-teal-300 flex items-center gap-1 whitespace-nowrap"><Zap className="w-5 h-5 fill-current" /> Shipsy</div>

              {/* SET 2 (Duplicate for Seamless Scroll) */}
              <div className="text-2xl font-black italic text-gray-100 whitespace-nowrap">SOC2</div>
              <div className="text-2xl font-bold text-teal-300 whitespace-nowrap">GPDP</div>
              <div className="text-2xl font-bold text-teal-300 whitespace-nowrap">GDPR</div>
              <div className="text-2xl font-bold tracking-tighter text-gray-200 whitespace-nowrap">ISO</div>
              <div className="text-2xl font-black uppercase text-white whitespace-nowrap">HIPAA</div>
              <div className="text-2xl font-bold text-emerald-300 whitespace-nowrap">NIST</div>
              <div className="text-2xl font-semibold text-gray-100 whitespace-nowrap">CCPA</div>
              <div className="text-2xl font-bold text-teal-300 flex items-center gap-1 whitespace-nowrap"><Zap className="w-5 h-5 fill-current" /> Shipsy</div>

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

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          <div className="relative h-[600px] w-full mt-24">
            <div className="absolute -inset-4 bg-white/50 border border-[hsl(var(--col-border))] rounded-3xl -z-10 shadow-sm" />

            <div className="absolute bottom-0 left-0 w-[45%] h-[180px] bg-gradient-to-br from-[hsl(var(--col-primary))] to-[hsl(var(--col-accent))] text-white p-6 pt-8 rounded-tr-xl bg-pattern-plus opacity-95 shadow-lg">
              <span className="font-bold tracking-widest text-[12px] uppercase">Startups</span>
              <div className="absolute -top-16 left-[20%] w-px h-16 bg-gradient-to-b from-transparent to-[hsl(var(--col-accent))]">
                <div className="absolute -top-1.5 -left-1.5 w-3 h-3 rounded-full bg-[hsl(var(--col-primary))] ring-4 ring-white" />
              </div>
            </div>

            <div className="absolute bottom-[180px] left-[20%] w-[50%] h-[180px] bg-[hsl(var(--col-bg))] border border-[hsl(var(--col-border))] p-6 pt-8 rounded-tr-xl rounded-bl-xl shadow-sm">
              <span className="font-bold tracking-widest text-[12px] uppercase text-[hsl(var(--col-primary))]">Growing</span >
              <div className="absolute -top-16 left-[30%] w-px h-16 bg-gradient-to-b from-transparent to-[hsl(var(--col-primary)/0.3)]">
                <div className="absolute -top-1.5 -left-1.5 w-3 h-3 rounded-full bg-[hsl(var(--col-primary))/0.3]" />
              </div>
            </div>

            <div className="absolute bottom-[360px] left-[50%] w-[45%] h-[180px] bg-white border border-[hsl(var(--col-border))] p-6 pt-8 shadow-sm rounded-tl-xl rounded-b-xl opacity-60">
              <span className="font-bold tracking-widest text-[12px] uppercase text-[hsl(var(--col-muted))]">Enterprises</span>
            </div>
          </div>

          <div className="space-y-6 pt-12">
            <div className="bg-white p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[hsl(var(--col-primary)/0.1)] relative z-10 transition-shadow">
              <span className="inline-block px-3 py-1 bg-[hsl(var(--col-primary)/0.1)] text-[hsl(var(--col-primary))] font-bold text-[12px] uppercase tracking-widest rounded-full mb-6">Startups</span>
              <h3 className="text-[32px] font-bold mb-6 tracking-tight">Your first compliance operator.</h3>
              <p className="text-[17px] text-[hsl(var(--col-muted))] leading-[1.6] mb-8">
                No one owns compliance at your startup. That's fine — until it isn't. Pramanik steps in as your compliance team: scopes your SOC 2, ISO 27001, or HIPAA program, connects to your systems, closes the gaps, and gets you to audit readiness.
              </p>
              <a href="#" className="font-semibold text-[hsl(var(--col-primary))] flex items-center gap-2 hover:gap-3 transition-all">Learn more <ArrowRight className="w-4 h-4" /></a>
            </div>

            <div className="p-8 border-b border-[hsl(var(--col-border))] opacity-60 hover:opacity-100 transition-opacity cursor-pointer group bg-white/50 rounded-xl mb-2">
              <div className="flex justify-between items-center">
                <div>
                  <span className="inline-block px-3 py-1 bg-gray-100 text-[hsl(var(--col-muted))] font-bold text-[12px] uppercase tracking-widest rounded-full mb-4">Growing Companies</span>
                  <h3 className="text-[28px] font-bold tracking-tight">Trust ops on autopilot.</h3>
                </div>
                <ChevronRight className="w-6 h-6 rotate-90 group-hover:translate-x-1 transition-transform text-[hsl(var(--col-primary))]" />
              </div>
            </div>

            <div className="p-8 opacity-60 hover:opacity-100 transition-opacity cursor-pointer group bg-white/50 rounded-xl">
              <div className="flex justify-between items-center">
                <div>
                  <span className="inline-block px-3 py-1 bg-gray-100 text-[hsl(var(--col-muted))] font-bold text-[12px] uppercase tracking-widest rounded-full mb-4">Enterprises</span>
                  <h3 className="text-[28px] font-bold tracking-tight">A defensible trust posture. Always.</h3>
                </div>
                <ChevronRight className="w-6 h-6 rotate-90 group-hover:translate-x-1 transition-transform text-[hsl(var(--col-primary))]" />
              </div>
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
            <h2 className="text-[48px] font-bold tracking-tight mb-6">200+ Frameworks. And Counting.</h2>
            <p className="text-[18px] text-[hsl(var(--col-muted))] leading-relaxed mb-8">
              SOC 2, ISO 27001, HIPAA, GDPR, PCI DSS, and 200+ global standards. Upload any additional regulation or contract — Pramanik translates it into controls automatically.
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
