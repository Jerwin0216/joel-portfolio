import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, ShieldCheck, BarChart3, Clock, ArrowRight, Sparkles, CheckCircle } from 'lucide-react';

interface ReportTemplate {
  id: string;
  subject: string;
  recipient: string;
  time: string;
  type: 'alert' | 'success' | 'info';
  metrics: { name: string; value: string; status: 'up' | 'down' | 'normal'; color: string }[];
  narrative: string;
}

const TEMPLATES: ReportTemplate[] = [
  {
    id: 'T-1',
    subject: '⚠️ [KPI VARIANCE BREACH] Fleet Performance Alert - TORM A/S',
    recipient: 'executive-board@torm-maritime.com',
    time: 'Today, 08:00 AM (Automated)',
    type: 'alert',
    metrics: [
      { name: 'Crew Well-being Index', value: '38% (Junior Officers)', status: 'down', color: 'text-rose-400' },
      { name: 'Rest-Hour Compliance', value: '81% (-19% Breach)', status: 'down', color: 'text-rose-400' },
      { name: 'Active Ingested Vessels', value: '89 of 89 Active', status: 'normal', color: 'text-emerald-400' }
    ],
    narrative: 'Automated ingestion pipelines detected a -19% compliance drop in Rest-Hour regulations among Junior Officers across 12 transiting vessels. Our DMAIC-aligned model has flagged this cluster for fatigue mitigation prior to scheduled ISO compliance audits.'
  },
  {
    id: 'T-2',
    subject: '🔒 [VALIDATION EXCLUSION] Automated Survey Anomaly Flagged',
    recipient: 'compliance-audit@torm-maritime.com',
    time: 'Yesterday, 17:30 PM (Automated)',
    type: 'info',
    metrics: [
      { name: 'Unsound Submissions', value: '2 Vessels Excluded', status: 'normal', color: 'text-amber-400' },
      { name: 'Extreme Concentration', value: '91% (Straight-lining)', status: 'up', color: 'text-rose-400' },
      { name: 'Response Time Duration', value: '14s Avg (Anomalous)', status: 'down', color: 'text-rose-400' }
    ],
    narrative: 'Statistical Performance Validator excluded responses from "Torm Anabel" & "Torm Diana". High-speedstraight-lining detected via Adjusted Standard Deviation (0.22σ) mapping. Workload reviews of excluded respondents are prioritized to bypass downstream bias in the CES 2026 Boardroom Deck.'
  },
  {
    id: 'T-3',
    subject: '✨ [MILESTONE ACHIEMENT] Global Vessel Participation Target Reached',
    recipient: 'coo-ops@torm-maritime.com',
    time: 'June 28, 2026, 09:12 AM (Automated)',
    type: 'success',
    metrics: [
      { name: 'Global Response Rate', value: '94% (High Confidence)', status: 'up', color: 'text-emerald-400' },
      { name: 'Unique Respondents', value: '2,314 Crew Members', status: 'up', color: 'text-emerald-400' },
      { name: 'Active Dialogue Index', value: '99% Good Dialogue', status: 'up', color: 'text-emerald-400' }
    ],
    narrative: 'Safety/Performance Delta dialogue milestones have achieved a record 94% response participation rate. Automated metrics indicate a 96% positive culture index globally, setting a benchmark for maritime ESG compliance standards.'
  }
];

export default function ExecutiveDecisionsSection() {
  const [activeTab, setActiveTab] = useState<string>('T-1');

  const selectedReport = TEMPLATES.find(t => t.id === activeTab) || TEMPLATES[0];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-premium">
      {/* Section Header */}
      <div className="p-6 border-b border-slate-800 bg-slate-950/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-semibold uppercase tracking-widest">
            <Mail className="h-4 w-4" />
            Stage 04 // Executive Strategy
          </div>
          <h3 className="font-display text-xl font-bold text-slate-100 mt-1">Automated Executive Reporting Platform</h3>
          <p className="text-slate-400 text-sm mt-0.5">Automating structured HTML reports to transition leadership from passive dashboards to proactive variance alerts.</p>
        </div>

        {/* Dynamic ROI Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-center">
            <div className="text-[10px] font-mono text-slate-500 uppercase">Manual Hours</div>
            <div className="text-sm font-bold text-emerald-400 mt-0.5">-5h / week</div>
          </div>
          <div className="bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-center">
            <div className="text-[10px] font-mono text-slate-500 uppercase">Turnaround</div>
            <div className="text-sm font-bold text-emerald-400 mt-0.5">-80% Speed</div>
          </div>
          <div className="bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-center hidden sm:block">
            <div className="text-[10px] font-mono text-slate-500 uppercase">Audit Workload</div>
            <div className="text-sm font-bold text-emerald-400 mt-0.5">-60% Automated</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Side: Inbox List */}
        <div className="lg:col-span-4 border-r border-slate-800 bg-slate-950/25">
          <div className="p-4 border-b border-slate-800 bg-slate-950/10 text-xs font-mono text-slate-400 uppercase tracking-wider">
            AUTOMATED DAILY PIPELINE INBOX
          </div>

          <div className="divide-y divide-slate-800/60 max-h-[440px] overflow-y-auto">
            {TEMPLATES.map((report) => {
              const isSelected = report.id === activeTab;
              return (
                <button
                  key={report.id}
                  onClick={() => setActiveTab(report.id)}
                  className={`w-full text-left p-4 transition duration-200 cursor-pointer flex flex-col gap-1.5 ${
                    isSelected
                      ? 'bg-indigo-500/10 border-l-2 border-l-indigo-500'
                      : 'hover:bg-slate-900/40 border-l-2 border-l-transparent'
                  }`}
                >
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                    <span>TO: {report.recipient.split('@')[0]}</span>
                    <span>{report.id}</span>
                  </div>
                  <div className={`text-xs font-sans font-bold leading-snug truncate ${
                    isSelected ? 'text-indigo-300' : 'text-slate-300'
                  }`}>
                    {report.subject}
                  </div>
                  <p className="text-[10px] text-slate-500 line-clamp-2">
                    {report.narrative}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Interactive Report HTML View */}
        <div className="lg:col-span-8 p-6 bg-slate-950/40 flex flex-col justify-between min-h-[440px]">
          <div>
            {/* Subject Area */}
            <div className="border-b border-slate-800/80 pb-4 mb-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono text-slate-400 gap-1">
                <span>From: <strong className="text-slate-300 font-medium">Joel Lolong (BI Automated Service)</strong></span>
                <span className="text-slate-500">{selectedReport.time}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono text-slate-400 mt-1 gap-1">
                <span>To: <strong className="text-slate-300 font-medium">{selectedReport.recipient}</strong></span>
                <span className="text-emerald-400 text-[10px] font-bold">● CLOUD RUN ROUTED</span>
              </div>
              <h4 className="text-sm font-sans font-extrabold text-slate-100 mt-3 leading-snug">
                {selectedReport.subject}
              </h4>
            </div>

            {/* Email Body Container (The Simulated Executive HTML layout) */}
            <div className="bg-slate-950 border border-slate-900 rounded-xl p-5 font-sans shadow-inner">
              <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-indigo-500" />
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Performance Intelligence Report</span>
                </div>
                <span className="text-[9px] font-mono text-slate-600 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
                  FORMAT: HTML_SECURE
                </span>
              </div>

              {/* Dynamic Alert Banner based on type */}
              <div className={`p-3.5 rounded-lg border text-xs leading-relaxed mb-4 ${
                selectedReport.type === 'alert' ? 'bg-rose-500/10 border-rose-500/20 text-rose-300' :
                selectedReport.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' :
                'bg-sky-500/10 border-sky-500/20 text-sky-300'
              }`}>
                <strong>INTELLIGENCE DISPATCH:</strong> {selectedReport.narrative}
              </div>

              {/* Dynamic Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
                {selectedReport.metrics.map((metric, i) => (
                  <div key={i} className="bg-slate-900/60 border border-slate-900 p-3 rounded-lg text-center">
                    <div className="text-[10px] font-mono text-slate-500">{metric.name}</div>
                    <div className={`text-xs font-bold font-mono mt-1 ${metric.color}`}>
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-[11px] text-slate-500 leading-relaxed mt-4 border-t border-slate-900 pt-3">
                This is an automated system-generated report sent on behalf of the TORM A/S Business Intelligence Team. High-risk variances are detected in accordance with Six Sigma DMAIC threshold baselines.
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] font-mono text-slate-500 border-t border-slate-800/60 pt-4 mt-6 gap-2">
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-4 w-4 text-emerald-400" /> STAR SCHEMA COMPLIANCE GUARANTEE
            </span>
            <span className="text-slate-400">DEPLOYED VIA GITHUB ACTIONS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
