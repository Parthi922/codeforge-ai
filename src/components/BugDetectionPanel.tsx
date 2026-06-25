import React, { useState } from "react";
import { Bug, ArrowRight, Check, Copy, HelpCircle, Code, CornerDownRight } from "lucide-react";
import { DebugBug } from "../types";

interface BugDetectionPanelProps {
  bugs: DebugBug[];
}

export default function BugDetectionPanel({ bugs }: BugDetectionPanelProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div id="bug-detection-panel" className="space-y-6">
      {/* Banner introduction */}
      <div className="card-3d p-5 flex items-start space-x-3.5">
        <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20 shrink-0">
          <Bug className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-100 flex items-center">
            Debug Specialist: Diagnostic Log
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed mt-1">
            The Debug Specialist performs logical simulation testing over multiple code-paths, tracking variable scopes, boundary index constraints, and missing condition gates. Below are the verified logical risks.
          </p>
        </div>
      </div>

      {bugs.length === 0 ? (
        <div className="card-3d p-8 text-center text-slate-500 text-xs">
          No active bugs or logical traps detected! Congratulations on writing robust, risk-free statements.
        </div>
      ) : (
        <div className="space-y-4">
          {bugs.map((bug) => {
            const isCopied = copiedId === bug.id;
            const badgeColor =
              bug.severity === "high"
                ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                : bug.severity === "medium"
                ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                : "bg-sky-500/10 text-sky-400 border-sky-500/20";

            return (
              <div
                key={bug.id}
                className="card-3d overflow-hidden"
              >
                {/* Bug Header banner */}
                <div className="bg-slate-950/80 px-5 py-4 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded border ${badgeColor}`}>
                      {bug.severity} severity
                    </span>
                    <h4 className="text-xs font-bold text-slate-200">{bug.title}</h4>
                    {bug.line && (
                      <span className="text-[10px] font-mono text-slate-500">
                        Line {bug.line}
                      </span>
                    )}
                  </div>
                </div>

                {/* Bug Details body */}
                <div className="p-5 space-y-4">
                  {/* Root Cause description */}
                  <div>
                    <h5 className="text-[10px] uppercase font-mono text-slate-500 tracking-wider flex items-center mb-1">
                      <CornerDownRight className="w-3.5 h-3.5 text-amber-500 mr-1 shrink-0" />
                      Root Cause Description
                    </h5>
                    <p className="text-xs text-slate-400 leading-relaxed ml-4">
                      {bug.rootCause}
                    </p>
                  </div>

                  {/* Impact/Symptom */}
                  <div className="border-l-2 border-slate-800 pl-4">
                    <h5 className="text-[10px] uppercase font-mono text-slate-500 tracking-wider flex items-center mb-1">
                      Symptom Impact
                    </h5>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {bug.description}
                    </p>
                  </div>

                  {/* Code Snippet if present */}
                  {bug.codeSnippet && (
                    <div className="bg-slate-950 rounded-lg border border-slate-800/60 overflow-hidden font-mono text-xs text-slate-300">
                      <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex justify-between items-center text-[10px] text-slate-500">
                        <span>CRITICAL CONTEXT</span>
                      </div>
                      <pre className="p-4 overflow-x-auto text-[11px] leading-relaxed select-text text-amber-100/90">
                        <code>{bug.codeSnippet}</code>
                      </pre>
                    </div>
                  )}

                  {/* Suggested Fix */}
                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-800/60 space-y-2">
                    <div className="flex items-center justify-between">
                      <h5 className="text-[10px] uppercase font-mono text-emerald-400 tracking-wider font-semibold">
                        Suggested Remediation Fix
                      </h5>
                      <button
                        onClick={() => handleCopy(bug.id, bug.fixSuggested)}
                        className="button-3d-secondary text-slate-200 transition-all px-3 py-1.5 rounded flex items-center space-x-1.5 text-[10px] font-mono"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Fix</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {bug.fixSuggested}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
