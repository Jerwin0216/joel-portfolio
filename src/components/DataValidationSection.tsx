import { useState } from 'react';
import { motion } from 'motion/react';
import { VALIDATION_MOCK_DATA, ValidationRecord } from '../types';
import { Shield, Settings, CheckCircle2, AlertTriangle, AlertCircle, TrendingDown, RefreshCw } from 'lucide-react';

export default function DataValidationSection() {
  const [extremeThreshold, setExtremeThreshold] = useState<number>(80);
  const [variationThreshold, setVariationThreshold] = useState<number>(0.5);
  const [selectedRecord, setSelectedRecord] = useState<ValidationRecord>(VALIDATION_MOCK_DATA[4]); // default Torm Anabel (Unsound)

  // Recalculate verdicts dynamically based on thresholds
  const computedRecords = VALIDATION_MOCK_DATA.map(rec => {
    let verdict: 'Sound' | 'Needs Review' | 'Unsound' = 'Sound';
    let remarks = rec.remarks;

    const isHighExtreme = rec.extremeAnswerConcentration >= extremeThreshold;
    const isLowVariation = rec.adjStdDev <= variationThreshold;

    if (isHighExtreme && isLowVariation) {
      verdict = 'Unsound';
      remarks = `DANGEROUS COMBINATION DETECTED: Extreme answers at ${rec.extremeAnswerConcentration}% (above ${extremeThreshold}%) with low variation at ${rec.adjStdDev} AdjStdDev (below ${variationThreshold}). Pattern indicates extreme Straight-lining.`;
    } else if (isHighExtreme || isLowVariation) {
      verdict = 'Needs Review';
      remarks = `INTEGRITY ALERT: Target limits exceeded. Extreme answers: ${rec.extremeAnswerConcentration}% (Limit: ${extremeThreshold}%) or Variation: ${rec.adjStdDev} (Limit: ${variationThreshold}). Manual auditor review is prioritized.`;
    } else {
      verdict = 'Sound';
      remarks = `VALIDATED: Organic data pattern. Answers show healthy distribution and standard timing. Clear for downstream Business Intelligence reporting.`;
    }

    return { ...rec, verdict, remarks };
  });

  const activeRecord = computedRecords.find(r => r.id === selectedRecord.id) || selectedRecord;

  // Sound counts based on live filters
  const soundCount = computedRecords.filter(r => r.verdict === 'Sound').length;
  const reviewCount = computedRecords.filter(r => r.verdict === 'Needs Review').length;
  const unsoundCount = computedRecords.filter(r => r.verdict === 'Unsound').length;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-premium">
      {/* Section Header */}
      <div className="p-6 border-b border-slate-800 bg-slate-950/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-semibold uppercase tracking-widest">
            <Shield className="h-4 w-4" />
            Stage 02 // Statistical Risk-Scoring
          </div>
          <h3 className="font-display text-xl font-bold text-slate-100 mt-1">Behavioral Pattern Validation</h3>
          <p className="text-slate-400 text-sm mt-0.5">Automating anomaly detection via Adjusted Standard Deviation and Extreme-Answer concentrations.</p>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full text-emerald-400">
            <CheckCircle2 className="h-3 w-3" /> {soundCount} Sound
          </div>
          <div className="flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full text-amber-400">
            <AlertTriangle className="h-3 w-3" /> {reviewCount} Review
          </div>
          <div className="flex items-center gap-1.5 bg-rose-500/10 border border-rose-500/20 px-2.5 py-1 rounded-full text-rose-400">
            <AlertCircle className="h-3 w-3" /> {unsoundCount} Unsound
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Side: Interactive Controls & Selected Item Inspection */}
        <div className="lg:col-span-5 p-6 border-r border-slate-800 flex flex-col justify-between h-[520px] bg-slate-950/20">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 uppercase tracking-wider mb-4">
              <Settings className="h-3.5 w-3.5" /> Anomaly Threshold Tuner
            </div>

            {/* Slider 1: Extreme Answers */}
            <div className="mb-5">
              <div className="flex justify-between text-xs font-mono mb-1.5">
                <span className="text-slate-300">Extreme-Answer Threshold</span>
                <span className="text-indigo-400 font-semibold">{extremeThreshold}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="95"
                step="5"
                value={extremeThreshold}
                onChange={(e) => setExtremeThreshold(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <p className="text-[10px] text-slate-500 mt-1">Triggers alert when percentage of 'Strongly Agree' exceeds this ceiling.</p>
            </div>

            {/* Slider 2: Adjusted StdDev */}
            <div className="mb-6 border-b border-slate-800/60 pb-6">
              <div className="flex justify-between text-xs font-mono mb-1.5">
                <span className="text-slate-300">Low Variation Limit (AdjStdDev)</span>
                <span className="text-indigo-400 font-semibold">{variationThreshold}σ</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="1.5"
                step="0.05"
                value={variationThreshold}
                onChange={(e) => setVariationThreshold(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <p className="text-[10px] text-slate-500 mt-1">Triggers alert when response variation goes below this standard deviation limit.</p>
            </div>

            {/* Inspect Selected Point */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-slate-200">{activeRecord.vessel}</span>
                <span className="text-[10px] font-mono text-slate-500">{activeRecord.company}</span>
              </div>
              
              <div className="grid grid-cols-3 gap-2 mt-3 text-center border-t border-b border-slate-800/60 py-2.5 my-2.5">
                <div>
                  <div className="text-[10px] font-mono text-slate-500">Extreme-Ans</div>
                  <div className="text-xs font-mono font-bold text-slate-300">{activeRecord.extremeAnswerConcentration}%</div>
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-500">Variation</div>
                  <div className="text-xs font-mono font-bold text-slate-300">{activeRecord.adjStdDev}σ</div>
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-500">Audit Speed</div>
                  <div className="text-xs font-mono font-bold text-slate-300">{activeRecord.qpm} QPM</div>
                </div>
              </div>

              <div className="flex items-start gap-2 mt-2">
                {activeRecord.verdict === 'Unsound' && (
                  <AlertCircle className="h-4 w-4 text-rose-500 mt-0.5 shrink-0" />
                )}
                {activeRecord.verdict === 'Needs Review' && (
                  <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                )}
                {activeRecord.verdict === 'Sound' && (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                )}
                <div className="text-[11px] leading-relaxed text-slate-400">
                  <span className={`font-mono font-bold uppercase text-[10px] mr-1 ${
                    activeRecord.verdict === 'Unsound' ? 'text-rose-400' :
                    activeRecord.verdict === 'Needs Review' ? 'text-amber-400' : 'text-emerald-400'
                  }`}>
                    [{activeRecord.verdict}]
                  </span>
                  {activeRecord.remarks}
                </div>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-500 italic mt-4">
            *Applied Lean Six Sigma DMAIC methodologies systematically reduced manual validation timelines by ~60%.
          </div>
        </div>

        {/* Right Side: Interactive Scatter-Plot Map */}
        <div className="lg:col-span-7 p-6 flex flex-col justify-between h-[520px]">
          <div>
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-1">Behavioral Clustering Workspace</h4>
            <p className="text-slate-500 text-xs">Click on any vessel bubble to audit standard deviations. Low variation clusters indicate straight-lining patterns.</p>
          </div>

          {/* Custom Interactive SVG Scatter Plot */}
          <div className="relative flex-1 bg-slate-950 border border-slate-800 rounded-xl my-4 overflow-hidden flex items-center justify-center p-4">
            
            {/* Absolute positioning of thresholds inside SVG view bounds */}
            {/* Horizontal Line for Extreme Answer Threshold */}
            <div 
              className="absolute left-10 right-4 border-t border-dashed border-rose-500/50 z-10 flex items-center justify-end"
              style={{ bottom: `${extremeThreshold}%` }}
            >
              <span className="text-[8px] font-mono text-rose-400 bg-slate-950 px-1 border border-rose-900/40 rounded mr-2">
                Extreme Answer Threshold: {extremeThreshold}%
              </span>
            </div>

            {/* Vertical Line for Low Variation Limit */}
            <div 
              className="absolute bottom-10 top-4 border-l border-dashed border-amber-500/50 z-10 flex items-end"
              style={{ left: `${(variationThreshold / 2.0) * 80 + 10}%` }}
            >
              <span className="text-[8px] font-mono text-amber-400 bg-slate-950 px-1 border border-amber-900/40 rounded ml-1 mb-2 transform -translate-x-1/2 whitespace-nowrap">
                Low Variation Threshold: {variationThreshold}σ
              </span>
            </div>

            {/* SVG Plot Content */}
            <svg viewBox="0 0 500 300" className="w-full h-full text-slate-700 z-20">
              {/* Grid Lines */}
              <line x1="40" y1="260" x2="480" y2="260" stroke="#1e293b" strokeWidth="1" />
              <line x1="40" y1="20" x2="40" y2="260" stroke="#1e293b" strokeWidth="1" />
              
              {/* Grid lines helper */}
              <line x1="40" y1="140" x2="480" y2="140" stroke="#0f172a" strokeWidth="1" strokeDasharray="2,2" />
              <line x1="260" y1="20" x2="260" y2="260" stroke="#0f172a" strokeWidth="1" strokeDasharray="2,2" />

              {/* Axis Labels */}
              <text x="260" y="285" fill="#64748b" fontSize="9" textAnchor="middle" fontFamily="monospace">
                Answer Spread / Variation (AdjStdDev σ)
              </text>
              <text x="12" y="140" fill="#64748b" fontSize="9" textAnchor="middle" transform="rotate(-90 12 140)" fontFamily="monospace">
                Extreme Answer Concentration (%)
              </text>

              {/* Ticks */}
              <text x="40" y="272" fill="#475569" fontSize="8" textAnchor="middle" fontFamily="monospace">0.0</text>
              <text x="150" y="272" fill="#475569" fontSize="8" textAnchor="middle" fontFamily="monospace">0.5</text>
              <text x="260" y="272" fill="#475569" fontSize="8" textAnchor="middle" fontFamily="monospace">1.0</text>
              <text x="370" y="272" fill="#475569" fontSize="8" textAnchor="middle" fontFamily="monospace">1.5</text>
              <text x="480" y="272" fill="#475569" fontSize="8" textAnchor="middle" fontFamily="monospace">2.0+</text>

              <text x="32" y="263" fill="#475569" fontSize="8" textAnchor="end" fontFamily="monospace">0%</text>
              <text x="32" y="143" fill="#475569" fontSize="8" textAnchor="end" fontFamily="monospace">50%</text>
              <text x="32" y="25" fill="#475569" fontSize="8" textAnchor="end" fontFamily="monospace">100%</text>

              {/* Dynamic Points Render */}
              {computedRecords.map((point) => {
                // Map AdjStdDev (0 to 2.2) to X: 40 to 480
                // Map extremeAnswerConcentration (0 to 100) to Y: 260 to 20
                const xVal = Math.min(point.adjStdDev, 2.2);
                const cx = 40 + (xVal / 2.2) * 410;
                const cy = 260 - (point.extremeAnswerConcentration / 100) * 230;

                const isSelected = point.id === activeRecord.id;

                let fill = '#10b981'; // sound
                if (point.verdict === 'Unsound') fill = '#f43f5e';
                else if (point.verdict === 'Needs Review') fill = '#f59e0b';

                return (
                  <g key={point.id} className="cursor-pointer" onClick={() => setSelectedRecord(point)}>
                    {isSelected && (
                      <circle cx={cx} cy={cy} r="12" fill={fill} fillOpacity="0.15" className="animate-ping" />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? "7" : "5"}
                      fill={fill}
                      stroke={isSelected ? '#ffffff' : 'transparent'}
                      strokeWidth={isSelected ? '1.5' : '0'}
                      opacity={isSelected ? "1" : "0.75"}
                      className="transition-all duration-300 hover:opacity-100"
                    />
                    {/* Tiny identifier */}
                    <text
                      x={cx}
                      y={cy - 10}
                      fill={isSelected ? '#f8fafc' : '#94a3b8'}
                      fontSize={isSelected ? "8" : "7"}
                      fontWeight={isSelected ? "bold" : "normal"}
                      textAnchor="middle"
                      fontFamily="monospace"
                      opacity={isSelected ? "1" : "0.5"}
                    >
                      {point.vessel.split(' ')[1]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-t border-slate-800/60 pt-4">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-slate-500" /> Standard Outlier Boundary Model
            </span>
            <span className="text-slate-400">STAR SCHEMA AUDIT STANDARD</span>
          </div>
        </div>
      </div>
    </div>
  );
}
