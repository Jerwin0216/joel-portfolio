import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, ShieldAlert, BarChart3, Mail, 
  Award, Layers, Server, ShieldCheck, 
  Download, ArrowRight, Compass, Sparkles, 
  Terminal, Building, CheckCircle, RefreshCw, Send, MapPin, Eye, FileSpreadsheet
} from 'lucide-react';

// Import our custom stages and components
import RawDataSection from './components/RawDataSection';
import DataValidationSection from './components/DataValidationSection';
import BusinessIntelligenceSection from './components/BusinessIntelligenceSection';
import ExecutiveDecisionsSection from './components/ExecutiveDecisionsSection';
import AIGP_SixSigmaWidget from './components/AIGP_SixSigmaWidget';
import ExperienceAndSkills from './components/ExperienceAndSkills';

const PIPELINE_STAGES = [
  {
    id: 'stage-1',
    number: '01',
    name: 'Raw Data',
    title: 'E.T.L. Pipeline Ingestion',
    desc: 'Automating standard schema definitions & tokenizing web-hook survey logs.',
    icon: Database,
    color: 'text-emerald-400'
  },
  {
    id: 'stage-2',
    number: '02',
    name: 'Validation',
    title: 'Statistical Risk-Scoring',
    desc: 'Deploying variance models to filter straight-lining & copycat submissions.',
    icon: ShieldCheck,
    color: 'text-indigo-400'
  },
  {
    id: 'stage-3',
    number: '03',
    name: 'Analytics',
    title: 'Business Intelligence',
    desc: 'Engineering star-schema models & advanced multi-dimensional heatmaps.',
    icon: BarChart3,
    color: 'text-sky-400'
  },
  {
    id: 'stage-4',
    number: '04',
    name: 'Decisions',
    title: 'Executive Action',
    desc: 'Translating patterns into automated HTML variance alerts with zero manual delay.',
    icon: Mail,
    color: 'text-purple-400'
  }
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadPercentage, setLoadPercentage] = useState(0);
  const [activeStage, setActiveStage] = useState('stage-3'); // default Stage 3 (Analytics Dashboard)
  const [loaderLog, setLoaderLog] = useState('decrypting raw bytes...');

  // Recruiter custom interactive proposal states
  const [recruiterName, setRecruiterName] = useState('');
  const [recruiterCompany, setRecruiterCompany] = useState('');
  const [isProposalGenerated, setIsProposalGenerated] = useState(false);

  useEffect(() => {
    // Elegant system telemetry loading simulation
    const interval = setInterval(() => {
      setLoadPercentage((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 400);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 15) + 5;
        const bounded = Math.min(next, 100);

        if (bounded < 30) setLoaderLog('establishing star schema bounds...');
        else if (bounded < 60) setLoaderLog('compiling Power Query formulas...');
        else if (bounded < 85) setLoaderLog('validating Six Sigma DMAIC limits...');
        else setLoaderLog('assembling executive deck...');

        return bounded;
      });
    }, 180);

    return () => clearInterval(interval);
  }, []);

  const handleGenerateProposal = (e: FormEvent) => {
    e.preventDefault();
    if (recruiterName.trim() && recruiterCompany.trim()) {
      setIsProposalGenerated(true);
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center p-6 z-50 font-mono">
        <div className="w-full max-w-md text-center space-y-6">
          <Terminal className="h-10 w-10 text-indigo-400 mx-auto animate-spin" />
          
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-500">
              <span>SYSTEM BOOT TELEMETRY</span>
              <span>{loadPercentage}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400 transition-all duration-200"
                style={{ width: `${loadPercentage}%` }}
              />
            </div>
          </div>

          <p className="text-xs text-slate-400 italic font-mono lowercase tracking-wide">
            &gt; {loaderLog}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      
      {/* Upper Navigation & Brand Label */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-950/80 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
            <span className="font-display font-bold text-slate-200 text-sm tracking-widest uppercase">JOEL LOLONG</span>
            <span className="font-mono text-[9px] text-slate-500 border border-slate-800 px-2 py-0.5 rounded-full hidden sm:block">
              BS INDUSTRIAL ENG. // LSSBB® CSSBB®
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="#value-chain"
              className="text-xs font-mono text-slate-400 hover:text-slate-100 transition duration-150 hidden md:block"
            >
              Interactive Pipeline
            </a>
            <a 
              href="#career"
              className="text-xs font-mono text-slate-400 hover:text-slate-100 transition duration-150 hidden md:block"
            >
              Career History
            </a>
            <a 
              href="#credentials"
              className="text-xs font-mono text-slate-400 hover:text-slate-100 transition duration-150"
            >
              Credentials
            </a>
            <a
              href="mailto:joelaureliusdelgado@gmail.com"
              className="px-3.5 py-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 text-xs font-sans font-semibold transition duration-150 flex items-center gap-1"
            >
              Contact Analyst <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Body Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        
        {/* Apple-style Display Typography Hero */}
        <section className="text-center max-w-4xl mx-auto py-8 sm:py-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-mono text-[10px] rounded-full uppercase tracking-widest">
            <Sparkles className="h-3.5 w-3.5" /> High-Confidence Business Intelligence
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-100 leading-[1.1]">
            Transforming Complex Operational Data into Executive Strategy.
          </h1>

          <p className="font-sans text-base sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            I combine a <span className="text-slate-100 font-medium">B.S. in Industrial Engineering</span> with rigorous <span className="text-slate-100 font-medium">Lean Six Sigma Black Belt</span> methodologies to engineer automated, validated, and high-fidelity reporting architectures.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <a
              href="#value-chain"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-slate-100 text-sm font-semibold transition duration-150 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
            >
              Explore Interactive Pipeline <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="mailto:joelaureliusdelgado@gmail.com"
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800 text-slate-300 text-sm font-semibold transition duration-150 flex items-center justify-center gap-2"
            >
              Get Executive Summary (Email) <Download className="h-4 w-4" />
            </a>
          </div>
        </section>

        {/* The Value-Chain Interactive Pipeline Selector */}
        <section id="value-chain" className="space-y-6 scroll-mt-24">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="font-display text-2xl font-bold text-slate-100">The BI Value Chain Pipeline</h2>
            <p className="text-slate-400 text-sm mt-1">
              Select any stage below to inspect the interactive live POC (Proof of Concept) illustrating his full data flow.
            </p>
          </div>

          {/* Stepper Pipeline Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PIPELINE_STAGES.map((stage) => {
              const StageIcon = stage.icon;
              const isActive = activeStage === stage.id;
              
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStage(stage.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition duration-200 flex flex-col justify-between h-[155px] cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 border-indigo-500/40 shadow-lg'
                      : 'border-slate-800/80 bg-slate-900/45 hover:bg-slate-900/80'
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="font-mono text-xs text-slate-500 font-bold">STAGE {stage.number}</span>
                    <StageIcon className={`h-5 w-5 ${stage.color}`} />
                  </div>
                  
                  <div>
                    <h4 className="font-display text-base font-bold text-slate-200 mt-3">{stage.name}</h4>
                    <p className="text-slate-400 text-xs mt-1 font-normal line-clamp-2 leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Stage Renderer */}
          <div className="pt-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                {activeStage === 'stage-1' && <RawDataSection />}
                {activeStage === 'stage-2' && <DataValidationSection />}
                {activeStage === 'stage-3' && <BusinessIntelligenceSection />}
                {activeStage === 'stage-4' && <ExecutiveDecisionsSection />}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Credentials / Badges Section */}
        <section id="credentials" className="space-y-6 scroll-mt-24">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="font-display text-2xl font-bold text-slate-100">Professional Credentials & Certifications</h2>
            <p className="text-slate-400 text-sm mt-1">Rigorous external verifications proving methodology compliance and technology masteries.</p>
          </div>
          <AIGP_SixSigmaWidget />
        </section>

        {/* Experience Timeline & Skills Catalog Section */}
        <section id="career" className="space-y-6 scroll-mt-24">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="font-display text-2xl font-bold text-slate-100">Career History & Core Competencies</h2>
            <p className="text-slate-400 text-sm mt-1">A timeline of high-impact corporate results across multinational organizations.</p>
          </div>
          <ExperienceAndSkills />
        </section>

        {/* Personalized Executive Proposal Block */}
        <section className="bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-950 border border-slate-850 p-8 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 h-48 w-48 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="max-w-3xl mx-auto space-y-6 text-center sm:text-left">
            <div>
              <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest font-bold">Interactive Sandbox</span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-100 mt-1">Request a Custom Proof of Concept</h3>
              <p className="text-slate-400 text-sm leading-relaxed mt-1">
                Enter your details below to generate a real-time personalized BI strategy outline directly formatted for your specific organization.
              </p>
            </div>

            {!isProposalGenerated ? (
              <form onSubmit={handleGenerateProposal} className="flex flex-col sm:flex-row gap-3 bg-slate-950/60 p-2.5 rounded-2xl border border-slate-850">
                <div className="flex-1 flex items-center gap-2 bg-slate-900/80 px-3 py-2 rounded-xl border border-slate-800">
                  <Building className="h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    placeholder="Your Company Name"
                    value={recruiterCompany}
                    onChange={(e) => setRecruiterCompany(e.target.value)}
                    className="w-full bg-transparent text-sm focus:outline-none text-slate-200 font-sans"
                  />
                </div>
                
                <div className="flex-1 flex items-center gap-2 bg-slate-900/80 px-3 py-2 rounded-xl border border-slate-800">
                  <span className="font-mono text-xs text-slate-500">Recruiter:</span>
                  <input
                    type="text"
                    required
                    placeholder="Your Name / Title"
                    value={recruiterName}
                    onChange={(e) => setRecruiterName(e.target.value)}
                    className="w-full bg-transparent text-sm focus:outline-none text-slate-200 font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-sans text-xs font-extrabold cursor-pointer transition duration-150 flex items-center justify-center gap-1"
                >
                  Generate Pitch <Send className="h-3.5 w-3.5 fill-slate-950" />
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-950 border border-slate-850 p-6 rounded-2xl space-y-4 text-left"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Tailored Executive Briefing</span>
                  </div>
                  <button 
                    onClick={() => {
                      setIsProposalGenerated(false);
                      setRecruiterCompany('');
                      setRecruiterName('');
                    }}
                    className="text-[10px] font-mono text-slate-500 hover:text-slate-300 transition duration-150 cursor-pointer"
                  >
                    Reset Form
                  </button>
                </div>

                <div className="space-y-3 font-sans">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Dear <strong className="text-indigo-300">{recruiterName}</strong> at <strong className="text-indigo-300">{recruiterCompany}</strong>,
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Based on your focus on data accuracy and executive visibility, Joel Aurelius Lolong's portfolio is engineered to address high-stakes data integrity. Here is how his core pipeline directly applies to <strong className="text-slate-200 font-semibold">{recruiterCompany}</strong>:
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                      <strong className="text-emerald-400 font-mono text-[10px] block uppercase">Raw Data & Ingestion</strong>
                      Joel can automate your manual report assembly—eliminating approximately <span className="text-slate-100 font-bold">5+ hours per week</span> using advanced Power Query M-Language definitions.
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                      <strong className="text-indigo-400 font-mono text-[10px] block uppercase">Statistical Validation</strong>
                      Using Lean Six Sigma DMAIC, Joel designs automated threshold-based outlier logic to validate survey/operational metrics, cutting manual auditing overhead by <span className="text-slate-100 font-bold">60%</span>.
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] font-mono text-slate-500 border-t border-slate-800/60 pt-4 mt-4">
                  <span className="flex items-center gap-1 text-emerald-400 font-bold">
                    <CheckCircle className="h-4 w-4" /> TAILORED BI SOLUTION READY
                  </span>
                  <a 
                    href="mailto:joelaureliusdelgado@gmail.com?subject=Inquiry from Web Proposal - Joel Lolong"
                    className="text-indigo-400 hover:text-indigo-300 hover:underline transition duration-150"
                  >
                    Schedule Stakeholder Demo &gt;&gt;
                  </a>
                </div>
              </motion.div>
            )}
          </div>
        </section>

      </main>

      {/* Footer Area */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12 text-slate-500 text-xs font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <div>© 2026 Joel Aurelius Lolong. All rights reserved.</div>
            <div className="text-[10px] text-slate-600">Built using React 19, Tailwind CSS v4, and Framer Motion. Deployed on secure Cloud Run container.</div>
          </div>

          <div className="flex justify-center gap-6">
            <a href="mailto:joelaureliusdelgado@gmail.com" className="hover:text-slate-300 transition duration-150">Email</a>
            <a href="https://coursera.org/verify/professional-cert/Q2YX9RU8NAXD" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 transition duration-150">Coursera Verify</a>
            <span className="text-slate-800">|</span>
            <span className="text-[10px] text-indigo-400">STAR SCHEMA COMPLIANT</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
