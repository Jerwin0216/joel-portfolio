import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WORK_EXPERIENCE } from '../types';
import { Briefcase, Layers, GraduationCap, ChevronRight, Check, Award, ArrowDownToLine, CheckCircle2 } from 'lucide-react';

const SKILLS_MATRIX = [
  {
    category: 'Business Intelligence & Design',
    items: ['Power BI', 'DAX (Advanced Formulas)', 'Deneb/Vega-Lite', 'Dashboard Architecture', 'Executive Reporting', 'KPI Development', 'Data Storytelling']
  },
  {
    category: 'Data Modeling & Structure',
    items: ['Relationship Design', 'Bridge Tables', 'Star Schema', 'Historical Comparison Models', 'Calculated Tables', 'Business Logic Implementation']
  },
  {
    category: 'Analytics & Statistics',
    items: ['Statistical Analysis', 'Survey Analytics', 'Trend Analysis', 'Variance Analysis', 'Root Cause Analysis', 'Driver Analysis', 'Anomaly Detection']
  },
  {
    category: 'Data Engineering & Governance',
    items: ['SQL (MySQL)', 'Power Query (M Language)', 'Excel 365 (Advanced)', 'ETL Pipeline Design', 'Data Transformation', 'Data Governance']
  },
  {
    category: 'Automation & Deployment',
    items: ['Workflow Automation', 'HTML Email Templating', 'Automated KPI Alerts', 'GitHub Pages Docs', 'Report Standardization', 'Process Automation']
  }
];

export default function ExperienceAndSkills() {
  const [activeJobIdx, setActiveJobIdx] = useState<number>(0);
  const selectedJob = WORK_EXPERIENCE[activeJobIdx];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Experience Timeline Panel */}
      <div className="lg:col-span-7 space-y-6">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Briefcase className="h-4 w-4 text-indigo-400" /> Career Milestones
          </h4>
          <span className="text-[10px] font-mono text-slate-500">5+ Years Professional Experience</span>
        </div>

        {/* Timeline Selector Tabs */}
        <div className="flex flex-col sm:flex-row gap-2 bg-slate-950/40 p-2 border border-slate-800 rounded-2xl">
          {WORK_EXPERIENCE.map((job, idx) => {
            const isActive = activeJobIdx === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveJobIdx(idx)}
                className={`flex-1 text-left sm:text-center px-4 py-3 rounded-xl transition duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-bold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
                }`}
              >
                <div className="text-xs font-sans font-bold leading-tight truncate">{job.company}</div>
                <div className="text-[10px] font-mono text-slate-500 mt-0.5">{job.period.split('–')[0]}</div>
              </button>
            );
          })}
        </div>

        {/* Selected Job Card Details */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeJobIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-premium space-y-4"
          >
            <div>
              <div className="text-xs font-mono text-indigo-400 font-medium uppercase tracking-wider">{selectedJob.period}</div>
              <h4 className="font-display text-xl font-bold text-slate-100 mt-1">{selectedJob.role}</h4>
              <div className="text-sm font-sans text-slate-400 mt-0.5">{selectedJob.company} // <span className="font-mono text-xs">{selectedJob.location}</span></div>
            </div>

            {/* Achievement Bullet list */}
            <div className="space-y-3.5 pt-2">
              {selectedJob.bullets.map((bullet, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="h-5 w-5 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    {bullet}
                  </p>
                </div>
              ))}
            </div>

            {/* Skills Utilized in this Role */}
            <div className="border-t border-slate-800/60 pt-4 mt-6">
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2.5">Skills Leveraged</div>
              <div className="flex flex-wrap gap-1.5">
                {selectedJob.skills.map((skill, i) => (
                  <span key={i} className="px-2 py-1 rounded bg-slate-950 border border-slate-850 text-[10px] font-mono text-slate-400 font-semibold">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Academic Foundation Box */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4">
          <div className="h-12 w-12 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400 shrink-0">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-500 uppercase">Academic Core Foundation</div>
            <h5 className="text-xs font-sans font-bold text-slate-200">Bachelor of Science in Industrial Engineering</h5>
            <p className="text-[11px] text-slate-400 mt-0.5">Polytechnic University of the Philippines – Manila (Class of 2014 – 2019)</p>
          </div>
        </div>
      </div>

      {/* Competency Skills Matrix Panel */}
      <div className="lg:col-span-5 space-y-6">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Layers className="h-4 w-4 text-indigo-400" /> BI Skills Catalog
          </h4>
          <span className="text-[10px] font-mono text-slate-500">Structured Matrices</span>
        </div>

        <div className="space-y-4">
          {SKILLS_MATRIX.map((group, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm hover:border-slate-750 transition duration-150">
              <h5 className="text-xs font-mono font-bold text-slate-100 uppercase border-b border-slate-800/50 pb-2 flex items-center justify-between">
                <span>{group.category}</span>
                <ChevronRight className="h-3 w-3 text-indigo-400" />
              </h5>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-900 text-slate-300 font-sans text-xs flex items-center gap-1 font-medium">
                    <CheckCircle2 className="h-3 w-3 text-indigo-400 shrink-0" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
