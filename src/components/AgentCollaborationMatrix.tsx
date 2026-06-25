import React, { useState } from "react";
import { 
  Activity, 
  Check, 
  CheckCircle, 
  AlertTriangle, 
  Play, 
  RefreshCw, 
  ShieldAlert, 
  Zap, 
  Wifi, 
  XCircle,
  HelpCircle
} from "lucide-react";

interface AgentRelationship {
  id: string;
  from: string;
  to: string;
  label: string;
  trust: string;
  status: "Ready" | "Active" | "Checking" | "Failed" | "Verified";
  latency: string;
  monitored: boolean;
}

export default function AgentCollaborationMatrix() {
  const [relationships, setRelationships] = useState<AgentRelationship[]>([
    { id: "1", from: "Orchestrator", to: "Reviewer", label: "Delegate Task", trust: "99.8%", status: "Ready", latency: "14ms", monitored: true },
    { id: "2", from: "Reviewer", to: "Debugger", label: "Smell Reports", trust: "98.5%", status: "Active", latency: "48ms", monitored: true },
    { id: "3", from: "Debugger", to: "Security", label: "AST Hand-off", trust: "99.2%", status: "Ready", latency: "22ms", monitored: true },
    { id: "4", from: "Security", to: "Scribe", label: "Secure Index", trust: "99.9%", status: "Ready", latency: "8ms", monitored: true },
    { id: "5", from: "Scribe", to: "Orchestrator", label: "Markdown Docs", trust: "97.4%", status: "Ready", latency: "115ms", monitored: false },
  ]);

  const [isSweeping, setIsSweeping] = useState(false);
  const [sweepProgress, setSweepProgress] = useState(0);

  // Toggle individual monitoring
  const toggleMonitored = (id: string) => {
    setRelationships(prev => 
      prev.map(rel => rel.id === id ? { ...rel, monitored: !rel.monitored } : rel)
    );
  };

  // Perform check for a single connection
  const checkSingleConnection = async (id: string) => {
    setRelationships(prev => 
      prev.map(rel => rel.id === id ? { ...rel, status: "Checking" } : rel)
    );

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Generate random mock status outcome
    const success = Math.random() > 0.08; 
    const randomLatency = Math.floor(Math.random() * 95 + 5) + "ms";

    setRelationships(prev => 
      prev.map(rel => {
        if (rel.id === id) {
          return { 
            ...rel, 
            status: success ? "Verified" : "Failed",
            latency: randomLatency,
            trust: success ? (95 + Math.random() * 4.9).toFixed(1) + "%" : "0.0%"
          };
        }
        return rel;
      })
    );
  };

  // Trigger global sweep of all monitored channels
  const triggerMatrixSweep = async () => {
    if (isSweeping) return;
    setIsSweeping(true);
    setSweepProgress(0);

    // Filter which nodes to scan
    const toScan = relationships.filter(r => r.monitored);
    if (toScan.length === 0) {
      setIsSweeping(false);
      return;
    }

    // Set all monitored to checking
    setRelationships(prev => 
      prev.map(rel => rel.monitored ? { ...rel, status: "Checking" } : rel)
    );

    for (let i = 0; i < toScan.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 600));
      const targetId = toScan[i].id;
      const success = Math.random() > 0.05; 
      const randomLatency = Math.floor(Math.random() * 70 + 8) + "ms";
      const randomTrust = (96 + Math.random() * 3.9).toFixed(1) + "%";

      setRelationships(prev => 
        prev.map(rel => {
          if (rel.id === targetId) {
            return {
              ...rel,
              status: success ? "Verified" : "Failed",
              latency: randomLatency,
              trust: success ? randomTrust : "0.0%"
            };
          }
          return rel;
        })
      );
      setSweepProgress(Math.round(((i + 1) / toScan.length) * 100));
    }

    setIsSweeping(false);
  };

  return (
    <div id="agent-collaboration-matrix" className="w-full flex flex-col space-y-4 relative z-10 animate-fade-in">
      
      {/* Top action layout with 3D button and general statistics */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <span className="text-[10px] font-mono text-fuchsia-400 font-bold uppercase tracking-wider block">
            INTER-AGENT CONFIGURATION
          </span>
          <p className="text-[11px] text-slate-400">
            Select streams to verify latency and confidence ratios.
          </p>
        </div>

        {/* Global sweep control */}
        <div className="flex items-center space-x-2">
          {isSweeping && (
            <div className="flex items-center space-x-2 text-[10px] font-mono text-indigo-400">
              <RefreshCw className="w-3 h-3 animate-spin" />
              <span>Scanning: {sweepProgress}%</span>
            </div>
          )}
          <button
            onClick={triggerMatrixSweep}
            disabled={isSweeping}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono tracking-wide flex items-center space-x-1.5 transition-all ${
              isSweeping 
                ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-800" 
                : "button-3d-primary text-white cursor-pointer"
            }`}
          >
            <Zap className={`w-3.5 h-3.5 ${isSweeping ? "animate-pulse" : ""}`} />
            <span>{isSweeping ? "SWEEPING NODES..." : "RUN GLOBAL SWEEP"}</span>
          </button>
        </div>
      </div>

      {/* Grid-like Interactive Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-800/60 bg-slate-950/40 depth-3d-box">
        <table className="w-full text-left font-mono text-[10px] min-w-[500px]">
          <thead>
            <tr className="text-slate-500 border-b border-slate-800/80 bg-slate-900/30">
              <th className="py-2.5 px-4 text-center w-12">MONITOR</th>
              <th className="py-2.5 px-3">SOURCE AGENT</th>
              <th className="py-2.5 px-3">ROUTE</th>
              <th className="py-2.5 px-3">OPERATION LINK</th>
              <th className="py-2.5 px-3 text-center">TRUST LEVEL</th>
              <th className="py-2.5 px-3 text-center">LATENCY</th>
              <th className="py-2.5 px-3 text-center">PING STATUS</th>
              <th className="py-2.5 px-4 text-right w-24">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {relationships.map((rel) => {
              // Status Badge color helper
              let statusLabel = rel.status;
              let statusColor = "text-slate-400 bg-slate-900/50 border-slate-800";
              
              if (rel.status === "Checking") {
                statusColor = "text-amber-400 bg-amber-950/20 border-amber-500/20 animate-pulse";
              } else if (rel.status === "Verified") {
                statusColor = "text-emerald-400 bg-emerald-950/20 border-emerald-500/20";
              } else if (rel.status === "Failed") {
                statusColor = "text-rose-400 bg-rose-950/20 border-rose-500/20";
              } else if (rel.status === "Active") {
                statusColor = "text-sky-400 bg-sky-950/20 border-sky-500/20";
              }

              return (
                <tr 
                  key={rel.id} 
                  className={`transition-all duration-150 ${
                    !rel.monitored ? "opacity-40" : "hover:bg-slate-900/20"
                  }`}
                >
                  {/* Monitor Checkbox Toggle */}
                  <td className="py-3 px-4 text-center">
                    <input
                      type="checkbox"
                      checked={rel.monitored}
                      onChange={() => toggleMonitored(rel.id)}
                      className="rounded border-slate-700 text-indigo-600 focus:ring-indigo-500/50 focus:ring-offset-0 bg-slate-900 w-3.5 h-3.5 cursor-pointer accent-indigo-500"
                      title="Toggle node scanner"
                    />
                  </td>

                  {/* Signal Source */}
                  <td className="py-3 px-3">
                    <span className="font-bold text-slate-200">{rel.from}</span>
                  </td>

                  {/* Route Indicator */}
                  <td className="py-3 px-3 text-slate-500">
                    ➜ <span className="text-slate-400">{rel.to}</span>
                  </td>

                  {/* Action link */}
                  <td className="py-3 px-3">
                    <span className="text-slate-400 italic text-[9px] bg-slate-900/30 px-2 py-0.5 rounded border border-slate-800/40">
                      {rel.label}
                    </span>
                  </td>

                  {/* Confidence ratio */}
                  <td className="py-3 px-3 text-center">
                    <span className={`font-bold ${rel.status === "Failed" ? "text-rose-500" : "text-emerald-400"}`}>
                      {rel.trust}
                    </span>
                  </td>

                  {/* Current Latency */}
                  <td className="py-3 px-3 text-center text-slate-400">
                    {rel.latency}
                  </td>

                  {/* Status Badge */}
                  <td className="py-3 px-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-[9px] border font-bold uppercase tracking-wider inline-flex items-center space-x-1 ${statusColor}`}>
                      <span className={`w-1 h-1 rounded-full ${
                        rel.status === "Verified" ? "bg-emerald-400" : rel.status === "Failed" ? "bg-rose-400" : rel.status === "Checking" ? "bg-amber-400" : "bg-sky-400"
                      }`} />
                      <span>{statusLabel}</span>
                    </span>
                  </td>

                  {/* Ping Trigger Button */}
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => checkSingleConnection(rel.id)}
                      disabled={isSweeping || rel.status === "Checking"}
                      className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-all border border-slate-800 hover:border-slate-700 text-[9px] font-bold font-mono tracking-wide cursor-pointer flex items-center space-x-1 ml-auto disabled:opacity-40"
                    >
                      <Wifi className="w-3 h-3" />
                      <span>PING</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mini Help Info Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-[9px] text-slate-500 px-1 pt-1 font-mono">
        <div className="flex items-center space-x-1">
          <CheckCircle className="w-3 h-3 text-emerald-500" />
          <span>Verified: Stream meets 95%+ consensus safety threshold</span>
        </div>
        <div className="flex items-center space-x-3">
          <span>Active streams: {relationships.filter(r => r.status === "Verified" || r.status === "Active").length} / 5</span>
          <span>Monitored targets: {relationships.filter(r => r.monitored).length}</span>
        </div>
      </div>
    </div>
  );
}
