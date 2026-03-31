import { PieChart, Pie, Cell, ResponsiveContainer, Label } from "recharts";
import { motion } from "framer-motion";
import { Shield, Globe, Lock } from "lucide-react";

const frameworks = [
  { name: "SOC 2 Type II", score: 85, color: "#6366f1", icon: Shield, id: "soc2" },
  { name: "ISO 27001", score: 42, color: "#8b5cf6", icon: Globe, id: "iso" },
  { name: "HIPAA", score: 68, color: "#10b981", icon: Lock, id: "hipaa" }
];

export default function MultiFrameworkScore({ scores = {} }) {
  // Use provided scores or defaults
  const data = frameworks.map(f => ({
    ...f,
    score: scores[f.id] || f.score
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {data.map((fw, i) => (
        <motion.div
          key={fw.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1 }}
          className="glass-card p-6 flex flex-col items-center justify-center relative overflow-hidden"
        >
          {/* Background Glow */}
          <div 
            className="absolute inset-0 opacity-[0.03] pointer-events-none" 
            style={{ background: `radial-gradient(circle at center, ${fw.color} 0%, transparent 70%)` }}
          />
          
          <div className="w-full h-48 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { value: fw.score },
                    { value: 100 - fw.score }
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  startAngle={90}
                  endAngle={-270}
                  paddingAngle={0}
                  dataKey="value"
                  stroke="none"
                >
                  <Cell fill={fw.color} />
                  <Cell fill="rgba(255,255,255,0.05)" />
                  <Label
                    content={({ viewBox }) => {
                      const { cx, cy } = viewBox;
                      return (
                        <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central">
                          <tspan
                            x={cx}
                            y={cy}
                            className="text-2xl font-bold fill-[hsl(var(--text-primary))]"
                          >
                            {fw.score}%
                          </tspan>
                        </text>
                      );
                    }}
                  />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            
            {/* Framework Icon */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-10 opacity-20">
               <fw.icon className="w-5 h-5" style={{ color: fw.color }} />
            </div>
          </div>

          <div className="text-center mt-2">
            <h4 className="font-bold text-lg mb-1">{fw.name}</h4>
            <p className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--text-muted))]">
              {fw.score >= 80 ? "Audit Ready" : fw.score >= 50 ? "In Progress" : "Gaps Detected"}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
