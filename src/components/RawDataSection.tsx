import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Database, Play, CheckCircle, RefreshCw, Terminal, ArrowRight, ShieldAlert } from 'lucide-react';

const RAW_MOCK_LOGS = [
  `{"id":"CES-23091","timestamp":"2026-04-10T08:12:00Z","rank":"Senior officer","age":"31-40","nationality":"Southeast Asia","answers":[4,4,3,4,4,4,4,3,4,4],"time_spent_secs":120}`,
  `{"id":"CES-23092","timestamp":"2026-04-10T08:14:15Z","rank":"Ratings","age":"21-30","nationality":"Indian subcontinent","answers":[4,4,4,4,4,4,4,4,4,4],"time_spent_secs":21}`,
  `{"id":"CES-23093","timestamp":"2026-04-10T08:15:30Z","rank":"Junior officer","age":"41-50","nationality":"Europe","answers":[2,3,2,1,2,3,2,3,2,2],"time_spent_secs":340}`,
  `{"id":"CES-23094","timestamp":"2026-04-10T08:18:02Z","rank":"Cadet","age":"Less than 20","answers":[4,4,4,4,4,4,4,4,4,4],"time_spent_secs":14}`,
  `{"id":"CES-23095","timestamp":"2026-04-10T08:20:11Z","rank":"Ratings","age":"51-60","nationality":"Southeast Asia","answers":[3,3,4,3,3,4,3,4,3,3],"time_spent_secs":280}`
];

const M_CODE_SNIPPET = `let
    Source = Json.Document(Web.Contents("https://api.vessel-engagement.com/v1/survey/2026")),
    #"Converted to Table" = Table.FromList(Source, Splitter.SplitByNothing(), null, null, ExtraValues.Error),
    #"Expanded Column1" = Table.ExpandRecordColumn(#"Converted to Table", "Column1", {"id", "rank", "age", "nationality", "answers", "time_spent_secs"}),
    #"Calculated Statistics" = Table.AddColumn(#"Expanded Column1", "AvgScore", each List.Average([answers])),
    #"Flagged Response Pattern" = Table.AddColumn(#"Calculated Statistics", "StdDevAnswers", each List.StandardDeviation([answers])),
    #"Changed Type" = Table.TransformColumnTypes(#"Flagged Response Pattern",{{"id", type text}, {"rank", type text}, {"age", type text}, {"time_spent_secs", Int64.Type}})
in
    #"Changed Type"`;

export default function RawDataSection() {
  const [logs, setLogs] = useState<string>(RAW_MOCK_LOGS.join('\n'));
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logOutput, setLogOutput] = useState<string[]>([]);
  const [ingestedCount, setIngestedCount] = useState(0);

  const handleIngest = () => {
    if (isProcessing) return;
    setIsProcessing(true);
    setProgress(0);
    setLogOutput([]);
    setIngestedCount(0);

    const logLines = logs.split('\n').filter(line => line.trim() !== '');
    let currentLineIdx = 0;

    const interval = setInterval(() => {
      if (currentLineIdx < logLines.length) {
        const currentLine = logLines[currentLineIdx];
        try {
          const parsed = JSON.parse(currentLine);
          const timestamp = new Date().toLocaleTimeString();
          
          let alertMsg = '';
          if (parsed.time_spent_secs < 30) {
            alertMsg = ' ⚠️ ALERT: Rapid response duration detected (<30s).';
          }

          setLogOutput(prev => [
            ...prev,
            `[${timestamp}] INGESTED: ID ${parsed.id} | ${parsed.rank} | ${parsed.nationality || 'Unknown'} | Duration: ${parsed.time_spent_secs}s${alertMsg}`
          ]);
          setIngestedCount(c => c + 1);
        } catch {
          setLogOutput(prev => [
            ...prev,
            `[${new Date().toLocaleTimeString()}] ❌ ERROR parsing line ${currentLineIdx + 1}: Invalid JSON payload.`
          ]);
        }
        currentLineIdx++;
        setProgress(Math.round((currentLineIdx / logLines.length) * 100));
      } else {
        clearInterval(interval);
        setIsProcessing(false);
        setLogOutput(prev => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] ✅ INGESTION PIPELINE IDLE: ${logLines.length} streams processed, data cached to staging schema.`
        ]);
      }
    }, 900);
  };

  const resetLogs = () => {
    setLogs(RAW_MOCK_LOGS.join('\n'));
    setLogOutput([]);
    setProgress(0);
    setIngestedCount(0);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-premium">
      {/* Top Header Panel */}
      <div className="p-6 border-b border-slate-800 bg-slate-950/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold uppercase tracking-widest">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Stage 01 // Ingestion Staging
          </div>
          <h3 className="font-display text-xl font-bold text-slate-100 mt-1">Raw Stream Parsing</h3>
          <p className="text-slate-400 text-sm mt-0.5">Automating schema definitions and tokenizing raw JSON web-hook endpoints.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={resetLogs}
            disabled={isProcessing}
            className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs transition duration-200 cursor-pointer disabled:opacity-50 flex items-center gap-1"
          >
            <RefreshCw className="h-3 w-3" /> Reset Mock
          </button>
          <button
            onClick={handleIngest}
            disabled={isProcessing}
            className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-sans text-xs font-semibold transition duration-200 shadow-lg shadow-emerald-500/20 cursor-pointer flex items-center gap-1.5"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="h-3.5 w-3.5 animate-spin" /> Ingesting...
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-slate-950" /> Run ETL Pipeline
              </>
            )}
          </button>
        </div>
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Col: Raw Input Area */}
        <div className="lg:col-span-5 p-6 border-r border-slate-800 flex flex-col h-[480px]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5 text-slate-500" /> RAW_STREAM_PAYLOAD.log
            </span>
            <span className="text-[10px] font-mono text-slate-500">Edit payload directly</span>
          </div>
          <textarea
            value={logs}
            onChange={(e) => setLogs(e.target.value)}
            disabled={isProcessing}
            className="flex-1 w-full bg-slate-950/80 p-4 rounded-xl border border-slate-800 text-slate-300 font-mono text-xs resize-none focus:outline-none focus:border-emerald-500/50 transition duration-200 leading-relaxed"
            placeholder="Paste raw survey JSON logs here..."
          />
          
          <div className="mt-4 bg-slate-950/40 p-4 border border-slate-800 rounded-xl">
            <h4 className="text-xs font-mono font-medium text-slate-200 uppercase tracking-wider mb-1">M Language Processing Block</h4>
            <p className="text-slate-400 text-xs leading-relaxed mb-2">Standardizing date ranges and expanding dynamic record arrays across non-identical periods.</p>
            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between items-center mt-2 text-[10px] font-mono text-slate-500">
              <span>Progress: {progress}%</span>
              <span>{ingestedCount} Records Loaded</span>
            </div>
          </div>
        </div>

        {/* Right Col: Console Output + Power Query Script */}
        <div className="lg:col-span-7 flex flex-col h-[480px]">
          {/* Tabs for Console / M Code */}
          <div className="flex border-b border-slate-800 bg-slate-950/20">
            <div className="px-4 py-3 text-xs font-mono border-r border-slate-800 text-emerald-400 bg-slate-900 border-b-2 border-b-emerald-400 flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5" /> Pipeline Console
            </div>
            <div className="px-4 py-3 text-xs font-mono text-slate-400 hover:text-slate-200 transition duration-200 flex items-center gap-1.5 bg-slate-950/10">
              M-Query Transformation Source
            </div>
          </div>

          <div className="flex-1 p-6 flex flex-col justify-between overflow-hidden bg-slate-950/60 font-mono text-xs">
            {/* Live Terminal Log Stream */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-2 scrollbar-thin scrollbar-thumb-slate-800">
              {logOutput.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center select-none py-10">
                  <Terminal className="h-8 w-8 text-slate-700 mb-2 animate-pulse" />
                  <p className="text-xs">Console Idle. Click 'Run ETL Pipeline' to begin stream extraction.</p>
                  <p className="text-[10px] text-slate-600 mt-1">M-Query step logic is pre-compiled for live analytics staging.</p>
                </div>
              ) : (
                logOutput.map((out, i) => (
                  <div key={i} className="text-[11px] leading-relaxed border-l-2 border-emerald-500/30 pl-2">
                    {out.includes('ALERT') ? (
                      <span className="text-amber-400">{out}</span>
                    ) : out.includes('ERROR') ? (
                      <span className="text-rose-400">{out}</span>
                    ) : (
                      <span className="text-slate-300">{out}</span>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* M Code Reference Drawer */}
            <div className="mt-4 pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between text-[10px] text-slate-500 uppercase tracking-widest mb-1.5">
                <span>Power Query (M) Formula Engine</span>
                <span className="text-slate-400">STAR SCHEMA CONFORMANT</span>
              </div>
              <pre className="text-[10px] text-slate-400 leading-relaxed overflow-x-auto p-2 bg-slate-950 border border-slate-900 rounded-lg">
                <code>{M_CODE_SNIPPET}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
