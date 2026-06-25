import React, { useState, useEffect } from "react";
import { MessageSquare, Calendar, Trash2, RefreshCw, FileText, Activity, AlertCircle, ChevronRight, HelpCircle } from "lucide-react";
import { MemoryInsights, HistoryRecord } from "../types";
import { getRecurringPatterns, clearMemory, RecurringPatternInsight } from "../agents/memoryCustodian";

interface MemoryInsightsSectionProps {
  insights: MemoryInsights;
  onLoadReport: (id: string) => void;
  activeReportId: string | undefined;
}

export default function MemoryInsightsSection({ insights, onLoadReport, activeReportId }: MemoryInsightsSectionProps) {
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [recurringPatterns, setRecurringPatterns] = useState<RecurringPatternInsight[]>([]);

  const fetchHistory = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/history");
      if (res.ok) {
        const data = await res.json();
        setHistory(data);
      }
    } catch (e) {
      console.error("Failed to load history lists", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
    setRecurringPatterns(getRecurringPatterns());
  }, [activeReportId]);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this report?")) return;
    try {
      const res = await fetch(`/api/history/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchHistory();
      }
    } catch (e) {
      console.error("Failed to delete report item", e);
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm("Are you sure you want to completely clear CodeForge AI's memory vault? This action is irreversible.")) return;
    try {
      const res = await fetch("/api/history/clear", { method: "POST" });
      if (res.ok) {
        setHistory([]);
        clearMemory();
        setRecurringPatterns([]);
      }
    } catch (e) {
      console.error("Failed to clear history database", e);
    }
  };

  return (
    <div id="memory-insights-section" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Columns: Consolidated Long-term Memory Insights */}
      <div className="lg:col-span-1 space-y-6">
        {/* Memory Vault card */}
        <div className="card-3d p-5">
          <div className="flex items-center space-x-2.5 mb-4">
            <div className="p-2 bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400 rounded-lg">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                Memory Custodian
              </h3>
              <p className="text-[10px] text-slate-400 font-mono">
                Long-term Context & Habit Tracking
              </p>
            </div>
          </div>

          <div className="space-y-4 text-xs leading-relaxed text-slate-300">
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">
                Project Evolution Summary
              </span>
              <p className="text-slate-400 bg-slate-950/40 p-3 rounded-lg border border-slate-800/40 leading-relaxed font-sans">
                {insights?.evolutionNotes ||
                  "The Memory Custodian is currently scanning. Over consecutive reviews, it notes architectural shifts, recurring vulnerabilities, and developer habits to suggest personalized standards."}
              </p>
            </div>

            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-2">
                Identified Core Patterns ({insights?.patternsFound?.length || 0})
              </span>
              {!insights?.patternsFound || insights.patternsFound.length === 0 ? (
                <p className="text-slate-500 italic text-[11px] pl-2 font-sans">
                  No patterns identified yet. Complete additional analysis cycles to build memory maps.
                </p>
              ) : (
                <div className="space-y-2 font-mono text-[11px]">
                  {insights.patternsFound.map((pat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center space-x-2 bg-slate-950/30 px-3 py-2 rounded-md border border-slate-800/40 text-slate-300"
                    >
                      <Activity className="w-3.5 h-3.5 text-fuchsia-400 shrink-0" />
                      <span className="truncate">{pat}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-slate-800/55 pt-3">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-2">
                Recurring Local Patterns ({recurringPatterns.length})
              </span>
              {recurringPatterns.length === 0 ? (
                <p className="text-slate-500 italic text-[11px] pl-2 font-sans">
                  No recurring local patterns detected yet. These will appear when issues crop up multiple times.
                </p>
              ) : (
                <div className="space-y-2">
                  {recurringPatterns.map((pat, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-950/35 px-3 py-2 rounded border border-slate-800/50 flex flex-col space-y-1 font-mono text-[10px]"
                    >
                      <div className="flex items-center space-x-2 text-slate-200 font-bold">
                        <AlertCircle className="w-3 h-3 text-indigo-400 shrink-0" />
                        <span className="truncate">{pat.type}</span>
                      </div>
                      <p className="text-[9px] text-indigo-300 pl-5 leading-normal font-sans">
                        {pat.insight}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Informational Help card */}
        <div className="card-3d p-4 text-[11px] text-slate-400 leading-normal flex items-start space-x-2.5">
          <HelpCircle className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
          <p>
            The Memory Custodian is loaded server-side. It maintains security baselines and tracks whether issues from previous file sweeps have been solved or repeated.
          </p>
        </div>
      </div>

      {/* Right Column: Historical Audits Catalog List */}
      <div className="lg:col-span-2 card-3d p-5 flex flex-col justify-between min-h-[450px]">
        <div>
          <div className="flex items-center justify-between mb-4 border-b border-slate-800/60 pb-3">
            <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider flex items-center">
              <Calendar className="w-4 h-4 mr-1.5 text-indigo-400" />
              Chronological Audit Catalog ({history.length})
            </h3>

            {history.length > 0 && (
              <button
                onClick={handleClearAll}
                className="text-slate-500 hover:text-rose-400 transition-colors flex items-center space-x-1.5 text-[10px] font-mono"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Wipe Vault</span>
              </button>
            )}
          </div>

          {isLoading ? (
            <div className="text-center py-20 text-slate-500 font-mono text-xs">
              Retrieving audit history files...
            </div>
          ) : history.length === 0 ? (
            <div className="text-center py-16 text-slate-500 text-xs font-mono flex flex-col items-center space-y-2">
              <FileText className="w-8 h-8 text-slate-800" />
              <span>Vault is empty. No historical files detected.</span>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[400px] overflow-y-auto pr-1">
              {history.map((record) => {
                const isActive = record.id === activeReportId;
                let scoreBg = "bg-rose-500/10 text-rose-400 border-rose-500/20";
                if (record.score >= 85) scoreBg = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
                else if (record.score >= 65) scoreBg = "bg-sky-500/10 text-sky-400 border-sky-500/20";
                else if (record.score >= 45) scoreBg = "bg-amber-500/10 text-amber-400 border-amber-500/20";

                return (
                  <div
                    key={record.id}
                    onClick={() => onLoadReport(record.id)}
                    className={`p-3.5 rounded-lg border text-xs cursor-pointer transition-all flex items-center justify-between gap-4 ${
                      isActive
                        ? "border-indigo-500 bg-indigo-950/20"
                        : "border-slate-800/80 bg-slate-950/30 hover:border-slate-700 hover:bg-slate-950/60"
                    }`}
                  >
                    <div className="flex items-center space-x-3 truncate">
                      <div className={`text-xs font-mono font-bold px-2.5 py-1.5 rounded border ${scoreBg} w-12 text-center`}>
                        {record.score}
                      </div>
                      <div className="truncate">
                        <span className="font-mono font-medium text-slate-200 block truncate">
                          {record.fileName}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          Language: {record.language.toUpperCase()} • {new Date(record.uploadedAt).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <button
                        onClick={(e) => handleDelete(record.id, e)}
                        className="text-slate-600 hover:text-rose-400 p-1.5 rounded hover:bg-slate-900/60 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <ChevronRight className="w-4 h-4 text-slate-600" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
