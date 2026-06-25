import React from "react";
import { Shield, ShieldAlert, ShieldCheck, AlertCircle, EyeOff, Terminal, Key } from "lucide-react";
import { SecurityVulnerability } from "../types";

interface SecurityAnalysisPanelProps {
  vulnerabilities: SecurityVulnerability[];
}

export default function SecurityAnalysisPanel({ vulnerabilities }: SecurityAnalysisPanelProps) {
  return (
    <div id="security-analysis-panel" className="space-y-6">
      {/* Overview introduction panel */}
      <div className="card-3d p-5 flex items-start space-x-3.5">
        <div className="p-2.5 bg-rose-500/10 text-rose-400 rounded-lg border border-rose-500/20 shrink-0">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-100 flex items-center">
            Security Sentinel: Vulnerability Audit
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed mt-1">
            The Security Sentinel conducts audits against OWASP Top 10 vulnerabilities, looking for path traversals, input injection patterns, hardcoded authentication credentials, and remote execution vectors.
          </p>
        </div>
      </div>

      {vulnerabilities.length === 0 ? (
        <div className="card-3d p-8 text-center text-emerald-400 text-xs flex flex-col items-center justify-center space-y-2">
          <ShieldCheck className="w-8 h-8 text-emerald-500" />
          <p className="font-semibold">Security Scan Clean!</p>
          <p className="text-slate-500 max-w-sm text-[11px]">
            No vulnerabilities, exposed API credentials, or injection risks were detected in this analysis.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {vulnerabilities.map((vuln) => {
            const badgeColor =
              vuln.severity === "high"
                ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                : vuln.severity === "medium"
                ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                : "bg-sky-500/10 text-sky-400 border-sky-500/20";

            return (
              <div
                key={vuln.id}
                className="card-3d overflow-hidden"
              >
                {/* Vulnerability Header */}
                <div className="bg-slate-950/80 px-5 py-4 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded border ${badgeColor}`}>
                      {vuln.severity} threat
                    </span>
                    <h4 className="text-xs font-bold text-slate-200">{vuln.title}</h4>
                    {vuln.line && (
                      <span className="text-[10px] font-mono text-slate-500">
                        Line {vuln.line}
                      </span>
                    )}
                  </div>
                </div>

                {/* Details layout */}
                <div className="p-5 space-y-4">
                  {/* Vulnerability description */}
                  <div>
                    <h5 className="text-[10px] uppercase font-mono text-slate-500 tracking-wider flex items-center mb-1">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-500 mr-1 shrink-0" />
                      Vulnerability Description
                    </h5>
                    <p className="text-xs text-slate-300 leading-relaxed ml-4.5">
                      {vuln.description}
                    </p>
                  </div>

                  {/* Threat Analysis / Vector */}
                  <div className="bg-slate-950/40 p-4 rounded-lg border border-slate-800/40 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                      <div>
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">
                          Threat Vector & Exploitability
                        </span>
                        <p className="text-slate-400 leading-relaxed">{vuln.threat}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">
                          Security Impact
                        </span>
                        <p className="text-rose-400 leading-relaxed">{vuln.impact}</p>
                      </div>
                    </div>
                  </div>

                  {/* Remediation Guide */}
                  <div className="bg-slate-950 p-4 rounded-lg border border-emerald-900/30 text-xs">
                    <h5 className="text-[10px] uppercase font-mono text-emerald-400 tracking-wider font-semibold mb-2">
                      Sentinel Remediation Guide
                    </h5>
                    <p className="text-slate-300 leading-relaxed font-sans">
                      {vuln.mitigation}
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
