import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HEATMAP_DATA, FREE_TEXT_THEMES, DEMOGRAPHICS_DATA } from '../types';
import { BarChart3, Users, Filter, TrendingUp, Info, MessageSquare, Flame } from 'lucide-react';

export default function BusinessIntelligenceSection() {
  const [activeRank, setActiveRank] = useState<string>('All');
  const [selectedTheme, setSelectedTheme] = useState<number>(1);

  // Dynamic values adjusting based on selected Rank filter (to simulate advanced DAX measures)
  const getDynamicEngagement = () => {
    switch (activeRank) {
      case 'Senior officer':
        return { detractors: 13, passives: 27, promoters: 60 };
      case 'Junior officer':
        return { detractors: 16, passives: 35, promoters: 49 };
      case 'Ratings':
        return { detractors: 10, passives: 28, promoters: 62 };
      case 'Cadet':
        return { detractors: 8, passives: 24, promoters: 68 };
      default:
        return { detractors: 13, passives: 30, promoters: 57 };
    }
  };

  const getHeatmapValue = (item: any) => {
    switch (activeRank) {
      case 'Senior officer':
        return item.seniorOfficer;
      case 'Junior officer':
        return item.juniorOfficer;
      case 'Ratings':
        return item.ratings;
      case 'Cadet':
        return item.cadet;
      default:
        return item.overall;
    }
  };

  const currentEngagement = getDynamicEngagement();
  const activeThemeObj = FREE_TEXT_THEMES.find(t => t.rank === selectedTheme) || FREE_TEXT_THEMES[0];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-premium">
      {/* Section Header */}
      <div className="p-6 border-b border-slate-800 bg-slate-950/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sky-400 font-mono text-xs font-semibold uppercase tracking-widest">
            <BarChart3 className="h-4 w-4" />
            Stage 03 // Business Intelligence Engine
          </div>
          <h3 className="font-display text-xl font-bold text-slate-100 mt-1">Crew Engagement Dashboard (CES 2026)</h3>
          <p className="text-slate-400 text-sm mt-0.5">Simulating advanced DAX measures, dynamic segmentations, and multi-dimensional heatmaps.</p>
        </div>

        {/* Filters Panel */}
        <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-1.5 overflow-x-auto">
          <span className="text-[10px] font-mono text-slate-500 px-2 flex items-center gap-1 shrink-0">
            <Filter className="h-3 w-3" /> RANK FILTER:
          </span>
          {['All', 'Senior officer', 'Junior officer', 'Ratings', 'Cadet'].map((rank) => (
            <button
              key={rank}
              onClick={() => setActiveRank(rank)}
              className={`px-3 py-1 rounded-lg text-xs font-sans transition duration-200 cursor-pointer whitespace-nowrap ${
                activeRank === rank
                  ? 'bg-sky-500/15 border border-sky-500/35 text-sky-300 font-medium'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
              }`}
            >
              {rank}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Side: Overview Cards & Heatmap */}
        <div className="lg:col-span-7 p-6 border-r border-slate-800 space-y-6">
          
          {/* Row 1: Overall Engagement Levels */}
          <div className="bg-slate-950/40 border border-slate-800/80 rounded-xl p-5">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Users className="h-4 w-4 text-sky-400" /> Overall Engagement Level (N=1,662)
              </h4>
              <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 border border-emerald-500/20 rounded-full">
                <TrendingUp className="h-3 w-3" /> Active DAX
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 items-center">
              {/* Detractors */}
              <div className="text-center bg-slate-950/60 p-3 border border-slate-900 rounded-xl">
                <div className="text-xs font-medium text-rose-400">Detractors</div>
                <div className="text-2xl font-display font-extrabold text-rose-500 my-0.5">{currentEngagement.detractors}%</div>
                <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden mt-1.5">
                  <div className="h-full bg-rose-500" style={{ width: `${currentEngagement.detractors}%` }} />
                </div>
              </div>

              {/* Passives */}
              <div className="text-center bg-slate-950/60 p-3 border border-slate-900 rounded-xl">
                <div className="text-xs font-medium text-amber-400">Passives</div>
                <div className="text-2xl font-display font-extrabold text-amber-500 my-0.5">{currentEngagement.passives}%</div>
                <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden mt-1.5">
                  <div className="h-full bg-amber-500" style={{ width: `${currentEngagement.passives}%` }} />
                </div>
              </div>

              {/* Promoters */}
              <div className="text-center bg-slate-950/60 p-3 border border-slate-900 rounded-xl">
                <div className="text-xs font-medium text-emerald-400">Promoters</div>
                <div className="text-2xl font-display font-extrabold text-emerald-500 my-0.5">{currentEngagement.promoters}%</div>
                <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden mt-1.5">
                  <div className="h-full bg-emerald-500" style={{ width: `${currentEngagement.promoters}%` }} />
                </div>
              </div>
            </div>

            {/* Custom Interactive Engagement Bar */}
            <div className="mt-4 flex h-6 rounded-lg overflow-hidden border border-slate-900/40">
              <div className="bg-rose-500/90 flex items-center justify-center text-[10px] font-bold text-slate-100 font-mono transition-all duration-500" style={{ width: `${currentEngagement.detractors}%` }}>
                {currentEngagement.detractors}%
              </div>
              <div className="bg-amber-500/90 flex items-center justify-center text-[10px] font-bold text-slate-100 font-mono transition-all duration-500" style={{ width: `${currentEngagement.passives}%` }}>
                {currentEngagement.passives}%
              </div>
              <div className="bg-emerald-500/90 flex items-center justify-center text-[10px] font-bold text-slate-100 font-mono transition-all duration-500" style={{ width: `${currentEngagement.promoters}%` }}>
                {currentEngagement.promoters}%
              </div>
            </div>
            <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 mt-2">
              <span>CRITICAL DEFICIT AREA (ROSE)</span>
              <span>STABLE PASSIVE BASE (AMBER)</span>
              <span>GROWTH & WELL-BEING LEADERS (EMERALD)</span>
            </div>
          </div>

          {/* Row 2: Promoters Category Heatmap */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                Category Heatmap (% Strongly Agree answers)
              </h4>
              <span className="text-[10px] font-mono text-slate-500 uppercase">Contextual Highlighting</span>
            </div>

            <div className="space-y-2 border border-slate-800/80 bg-slate-950/20 p-3 rounded-xl overflow-hidden">
              {HEATMAP_DATA.map((item, idx) => {
                const val = getHeatmapValue(item);
                
                // Color scaling dynamically depending on value
                let cellBg = 'bg-rose-500/10 border-rose-500/20 text-rose-300';
                if (val >= 65) cellBg = 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300';
                else if (val >= 50) cellBg = 'bg-sky-500/10 border-sky-500/20 text-sky-300';
                else if (val >= 40) cellBg = 'bg-amber-500/10 border-amber-500/20 text-amber-300';

                return (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-slate-950/60 border border-slate-900/60 hover:border-slate-800 transition duration-150">
                    <div className="flex-1 pr-4">
                      <div className="text-xs font-medium text-slate-200">{item.category}</div>
                      <div className="text-[10px] font-mono text-slate-500 mt-0.5">3-Year Trend: <span className={item.trend.includes('▲') ? 'text-emerald-400 font-bold' : 'text-rose-400'}>{item.trend}</span></div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="h-1.5 w-16 bg-slate-800 rounded-full overflow-hidden shrink-0">
                        <div className={`h-full ${
                          val >= 65 ? 'bg-emerald-400' :
                          val >= 50 ? 'bg-sky-400' :
                          val >= 40 ? 'bg-amber-400' : 'bg-rose-400'
                        }`} style={{ width: `${val}%` }} />
                      </div>
                      <div className={`w-14 text-center py-1 rounded border font-mono text-xs font-bold shrink-0 ${cellBg}`}>
                        {val}%
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Thematic Qualitative Feedback Analysis */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between h-[520px] bg-slate-950/10">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquare className="h-4 w-4 text-emerald-400" /> Qualitative Free-Text Themes
              </h4>
              <span className="text-[10px] font-mono text-amber-500 flex items-center gap-1">
                <Flame className="h-3.5 w-3.5 animate-pulse" /> 1,189 MENTIONS
              </span>
            </div>

            {/* List of 10 Themes */}
            <div className="space-y-1 overflow-y-auto max-h-[250px] pr-2 scrollbar-thin scrollbar-thumb-slate-800">
              {FREE_TEXT_THEMES.map((theme) => {
                const isSelected = selectedTheme === theme.rank;
                return (
                  <button
                    key={theme.rank}
                    onClick={() => setSelectedTheme(theme.rank)}
                    className={`w-full text-left p-2 rounded-lg flex items-center justify-between text-xs font-sans transition duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-300'
                        : 'border border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                    }`}
                  >
                    <span className="truncate pr-2 font-medium">
                      {theme.rank}. {theme.theme}
                    </span>
                    <span className="font-mono text-[10px] bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded shrink-0">
                      {theme.percentage}% ({theme.mentions})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Theme Narrative Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1 border-b border-slate-800/50 pb-1.5">
                <span>NARRATIVE DRILL-DOWN</span>
                <span className="text-emerald-400 font-bold">RANK #{activeThemeObj.rank} BY VOL</span>
              </div>
              <h5 className="text-xs font-sans font-bold text-slate-100">{activeThemeObj.theme}</h5>
              <p className="text-[11px] text-slate-400 leading-relaxed mt-1.5 font-normal">
                "{activeThemeObj.description}"
              </p>
            </div>

            <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 border-t border-slate-800/50 pt-2 mt-2">
              <span>Category Volume: {activeThemeObj.mentions}</span>
              <span>Ratio: {activeThemeObj.percentage}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
