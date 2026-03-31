import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, AlertTriangle, Shield, TrendingUp, ChevronRight, Terminal, Info } from "lucide-react";

const SEVERITY_MAP = {
  CRITICAL: { color: "text-red-400", bg: "bg-red-400/10", border: "border-red-400/20" },
  HIGH: { color: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-400/20" },
  MEDIUM: { color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/20" },
};

export default function CESPriorityFix({ priorityFixes = [], currentScore }) {
  const [expandedId, setExpandedId] = useState(null);

  if (!priorityFixes.length) return (
    <div className="glass-card p-12 text-center">
      <Shield className="w-12 h-12 text-emerald-400 mx-auto mb-4 opacity-50" />
      <h3 className="text-xl font-bold mb-2">Posture Optimized</h3>
      <p className="text-[hsl(var(--text-secondary))]">No high-priority CES fixes required at this time.</p>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
              <Zap className="w-5 h-5 text-orange-400" />
           </div>
           <div>
              <h3 className="text-xl font-bold">Fix Registry</h3>
              <p className="text-xs text-[hsl(var(--text-muted))] uppercase tracking-widest">Ranked by Critical Evidence Score (CES)</p>
           </div>
        </div>
        <div className="text-right">
           <p className="text-[hsl(var(--text-muted))] text-xs uppercase tracking-widest mb-1">Impact Potential</p>
           <p className="text-2xl font-bold text-emerald-400">+{priorityFixes.reduce((acc, f) => acc + (f.score_improvement || 0), 0)}%</p>
        </div>
      </div>

      <div className="space-y-4">
        {priorityFixes.map((fix, i) => (
          <motion.div
            key={fix.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`glass-card overflow-hidden transition-all duration-300 ${expandedId === fix.id ? 'ring-1 ring-indigo-500/30' : ''}`}
          >
            <div 
              className="p-6 cursor-pointer flex items-center justify-between group"
              onClick={() => setExpandedId(expandedId === fix.id ? null : fix.id)}
            >
              <div className="flex items-center gap-6 flex-1">
                <div className="text-2xl font-black text-[hsl(var(--text-muted))] opacity-20 w-8">
                  {String(i + 1).padStart(2, '0')}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-mono text-xs font-bold text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded border border-indigo-400/20">
                      {fix.id}
                    </span>
                    <h4 className="font-bold text-lg">{fix.title}</h4>
                  </div>
                  <div className="flex gap-2">
                    {fix.framework_mappings.map(fw => (
                      <span key={fw.framework} className="text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--text-muted))]">
                        • {fw.framework}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="hidden md:flex items-center gap-8 px-8 border-x border-white/5">
                   <div className="text-center">
                      <p className="text-[10px] text-[hsl(var(--text-muted))] uppercase tracking-tighter mb-1">CES Score</p>
                      <p className="font-mono font-bold text-orange-400">{fix.crvs_score || fix.ces_score}</p>
                   </div>
                   <div className="text-center">
                      <p className="text-[10px] text-[hsl(var(--text-muted))] uppercase tracking-tighter mb-1">Improvement</p>
                      <p className="font-mono font-bold text-emerald-400">+{fix.score_improvement}%</p>
                   </div>
                </div>
              </div>

              <div className={`p-2 rounded-lg transition-transform ${expandedId === fix.id ? 'rotate-90 bg-indigo-500/10 text-indigo-400' : 'text-[hsl(var(--text-muted))] group-hover:text-[hsl(var(--text-primary))]'}`}>
                <ChevronRight className="w-5 h-5" />
              </div>
            </div>

            <AnimatePresence>
              {expandedId === fix.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-8 border-t border-white/5"
                >
                  <div className="pt-6 grid md:grid-cols-2 gap-8">
                    {/* Impact Analysis */}
                    <div>
                      <h5 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-4 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" /> Impact Analysis
                      </h5>
                      <div className="space-y-4">
                        <p className="text-sm text-[hsl(var(--text-secondary))] leading-relaxed">
                          Fixing this control will satisfy requirements for <span className="text-[hsl(var(--text-primary))] font-medium">{fix.frameworks_satisfied} frameworks</span> and significantly reduce data exposure risk.
                        </p>
                        <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                           <div className="flex justify-between text-xs mb-2">
                              <span className="text-[hsl(var(--text-muted))]">Risk Velocity (CES)</span>
                              <span className="text-orange-400 font-bold">{fix.crvs_score || fix.ces_score} / 1000</span>
                           </div>
                           <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-orange-500" 
                                style={{ width: `${((fix.crvs_score || fix.ces_score) / 1000) * 100}%` }}
                              />
                           </div>
                        </div>
                      </div>
                    </div>

                    {/* Quick Resolve */}
                    <div className="flex flex-col h-full">
                       <h5 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-4 flex items-center gap-2">
                        <Terminal className="w-4 h-4" /> Resolution Blueprint
                      </h5>
                      <div className="flex-1 bg-black/40 rounded-xl p-4 font-mono text-xs text-blue-300 border border-white/5 relative group">
                        <div className="absolute top-2 right-2 opacity-20 group-hover:opacity-100 transition-opacity">
                           <button className="p-1.5 hover:bg-white/10 rounded">
                              <Info className="w-3 h-3 text-white" />
                           </button>
                        </div>
                        <div className="space-y-1">
                          {fix.issues?.map((issue, idx) => (
                            <p key={idx} className="flex gap-2">
                              <span className="text-red-500/50">!</span> {issue}
                            </p>
                          ))}
                          <p className="text-emerald-400/80 mt-4"># Proposed remediation via AWS CLI</p>
                          <p className="text-white/60">aws configservice put-config-rule ...</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
