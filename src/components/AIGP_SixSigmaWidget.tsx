import { motion } from 'motion/react';
import { Award, CheckCircle, ExternalLink, Calendar, ShieldCheck, GraduationCap } from 'lucide-react';

export default function AIGP_SixSigmaWidget() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      {/* Badge 1: Lean Six Sigma Black Belt */}
      <div className="relative group bg-slate-900 border border-slate-800 rounded-2xl p-6 overflow-hidden shadow-premium transition duration-300 hover:border-slate-700/80 hover:shadow-2xl">
        <div className="absolute top-0 right-0 h-40 w-40 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-bl-full pointer-events-none" />
        
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 bg-indigo-500/10 rounded-xl border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest">Global Credential</div>
              <h4 className="font-display text-lg font-bold text-slate-100">Lean Six Sigma Black Belt</h4>
            </div>
          </div>
          <span className="text-[10px] font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2.5 py-0.5 rounded-full">
            CSSBB®
          </span>
        </div>

        <div className="mt-6 space-y-3.5">
          <p className="text-xs text-slate-400 leading-relaxed">
            Formally evaluated for demonstrated experience, knowledge, and performance in achieving expertise in Six Sigma DMAIC methodology, regression modeling, and hypothesis testing.
          </p>

          <div className="grid grid-cols-3 gap-2 py-3 border-t border-b border-slate-800/60 text-center font-mono text-[10px]">
            <div>
              <div className="text-slate-500 uppercase">CPD/CEU</div>
              <div className="text-slate-300 font-bold mt-0.5">8 Granted</div>
            </div>
            <div>
              <div className="text-slate-500 uppercase">PMI® PDUs</div>
              <div className="text-slate-300 font-bold mt-0.5">8 Granted</div>
            </div>
            <div>
              <div className="text-slate-500 uppercase">SHRM PDCs</div>
              <div className="text-slate-300 font-bold mt-0.5">8 Granted</div>
            </div>
          </div>

          <div className="space-y-1.5 text-xs font-mono text-slate-500">
            <div className="flex justify-between">
              <span>Authority:</span>
              <span className="text-slate-400">AIGPE™ (Accredited)</span>
            </div>
            <div className="flex justify-between">
              <span>Credential ID:</span>
              <span className="text-slate-400 font-bold">24115274057269</span>
            </div>
            <div className="flex justify-between">
              <span>Certification ID:</span>
              <span className="text-slate-400">ZSSBB121143918</span>
            </div>
            <div className="flex justify-between">
              <span>Date Issued:</span>
              <span className="text-slate-400">May 14, 2023</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between text-xs font-mono text-slate-500 border-t border-slate-800/40 pt-4">
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-4 w-4 text-emerald-400" /> VERIFIED STATUS: ACTIVE
          </span>
          <span className="text-indigo-400 hover:text-indigo-300 transition duration-150 flex items-center gap-1">
            Check Register <ExternalLink className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      {/* Badge 2: Google Data Analytics Certificate */}
      <div className="relative group bg-slate-900 border border-slate-800 rounded-2xl p-6 overflow-hidden shadow-premium transition duration-300 hover:border-slate-700/80 hover:shadow-2xl">
        <div className="absolute top-0 right-0 h-40 w-40 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-bl-full pointer-events-none" />

        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 bg-emerald-500/10 rounded-xl border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">Professional Certificate</div>
              <h4 className="font-display text-lg font-bold text-slate-100">Google Data Analytics</h4>
            </div>
          </div>
          <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
            8 Courses
          </span>
        </div>

        <div className="mt-6 space-y-3.5">
          <p className="text-xs text-slate-400 leading-relaxed">
            Hands-on professional training focused on foundational data architectures, spreadsheet cleaning, SQL querying, data modeling, Tableau dashboards, and R programming methodologies.
          </p>

          <div className="grid grid-cols-2 gap-2 py-3 border-t border-b border-slate-800/60 text-center font-mono text-[10px]">
            <div>
              <div className="text-slate-500 uppercase">Provider</div>
              <div className="text-slate-300 font-bold mt-0.5">Google via Coursera</div>
            </div>
            <div>
              <div className="text-slate-500 uppercase">Syllabus</div>
              <div className="text-slate-300 font-bold mt-0.5">8 Specializations</div>
            </div>
          </div>

          <div className="space-y-1.5 text-xs font-mono text-slate-500">
            <div className="flex justify-between">
              <span>Primary Stack:</span>
              <span className="text-slate-400">SQL, Spreadsheets, Tableau, R</span>
            </div>
            <div className="flex justify-between">
              <span>Verification URL:</span>
              <span className="text-slate-400 truncate max-w-[140px] hover:text-emerald-300 transition duration-150">
                coursera.org/verify/professional-cert/Q2YX9RU8NAXD
              </span>
            </div>
            <div className="flex justify-between">
              <span>Date Issued:</span>
              <span className="text-slate-400">March 21, 2023</span>
            </div>
            <div className="flex justify-between">
              <span>Evaluation Status:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                Completed <CheckCircle className="h-3 w-3" />
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between text-xs font-mono text-slate-500 border-t border-slate-800/40 pt-4">
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-4 w-4 text-emerald-400" /> CREDENTIAL VALIDATED
          </span>
          <a
            href="https://coursera.org/verify/professional-cert/Q2YX9RU8NAXD"
            target="_blank"
            rel="noopener noreferrer animate-pulse"
            className="text-emerald-400 hover:text-emerald-300 transition duration-150 flex items-center gap-1"
          >
            Verify Certificate <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

    </div>
  );
}
