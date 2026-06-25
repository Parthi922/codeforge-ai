import React, { useEffect, useState, useRef } from "react";
import { Terminal, Shield, Eye, Bug, Code, FileText, Cpu, MessageSquare, CheckCircle2, ArrowRight } from "lucide-react";
import { AgentLog } from "../types";

const STATUS = {
  queued:  { label: "QUEUED",   color: "#888888" },
  running: { label: "RUNNING…", color: "#EF9F27" },
  done:    { label: "DONE ✓",   color: "#1D9E75" },
  error:   { label: "ERROR",    color: "#E24B4A" },
};

interface AgentActivityCenterProps {
  isLoading: boolean;
  activePhase: number; // 0 to 5
  logs: AgentLog[];
  activeReport?: any;
}

export default function AgentActivityCenter({ isLoading, activePhase, logs, activeReport }: AgentActivityCenterProps) {
  const consoleEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  useEffect(() => {
    (window as any).setAgentStatus = (agentId: string, state: "queued" | "running" | "done" | "error") => {
      const el = document.querySelector(`[data-agent="${agentId}"] .status`) as HTMLElement;
      if (el) {
        el.textContent = STATUS[state].label;
        el.style.color = STATUS[state].color;
        el.style.borderColor = `${STATUS[state].color}33`;
        el.style.backgroundColor = `${STATUS[state].color}11`;
      }
    };
  }, []);

  const agents = [
    {
      name: "Orchestrator",
      icon: Cpu,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30",
      description: "Allocates tasks & synthesizes engineering logs.",
      phase: 0,
    },
    {
      name: "Code Reviewer",
      icon: Eye,
      color: "text-sky-400 bg-sky-500/10 border-sky-500/30",
      description: "Assesses naming, complexity, & code smells.",
      phase: 1,
    },
    {
      name: "Debug Specialist",
      icon: Bug,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/30",
      description: "Checks execution paths & logical errors.",
      phase: 1,
    },
    {
      name: "Security Sentinel",
      icon: Shield,
      color: "text-rose-400 bg-rose-500/10 border-rose-500/30",
      description: "Audits vulnerability threats & OWASP risks.",
      phase: 2,
    },
    {
      name: "Test Architect",
      icon: Code,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
      description: "Constructs edge unit & integration tests.",
      phase: 2,
    },
    {
      name: "Refactoring Wizard",
      icon: ArrowRight,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/30",
      description: "Optimizes algorithmic efficiency & patterns.",
      phase: 3,
    },
    {
      name: "Documentation Scribe",
      icon: FileText,
      color: "text-teal-400 bg-teal-500/10 border-teal-500/30",
      description: "Writes function descriptors & README file.",
      phase: 4,
    },
    {
      name: "Memory Custodian",
      icon: MessageSquare,
      color: "text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/30",
      description: "Aggregates historical patterns & habits.",
      phase: 5,
    }
  ];

  return (
    <div id="agent-activity-center" className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      {/* Real-time Agent Matrix */}
      <div className={`xl:col-span-1 card-3d p-5 flex flex-col justify-between transition-all duration-300 ${
        isLoading
          ? "border-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,0.15)] scale-[1.01]"
          : ""
      }`}>
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
              Agent Collaboration Matrix
            </h3>
            {isLoading && (
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
            )}
          </div>

          <div className="space-y-3.5">
            {agents.map((agent) => {
              const isCompleted = activePhase > agent.phase;
              const isActive = activePhase === agent.phase && isLoading;

              let statusKey: "queued" | "running" | "done" | "error" = "queued";
              if (isLoading) {
                if (isCompleted) {
                  statusKey = "done";
                } else if (isActive) {
                  statusKey = "running";
                } else {
                  statusKey = "queued";
                }
              } else {
                if (activeReport || logs.length > 0) {
                  statusKey = "done";
                } else {
                  statusKey = "queued";
                }
              }

              const AgentIcon = agent.icon;

              return (
                <div
                  key={agent.name}
                  data-agent={agent.name}
                  className={`p-3 rounded-lg border transition-all flex items-start justify-between ${
                    isActive
                      ? "border-indigo-500 bg-indigo-950/10 scale-[1.01] shadow-md shadow-indigo-950/20"
                      : "border-slate-800/60 bg-slate-950/20"
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-md border ${agent.color} shrink-0`}>
                      <AgentIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-slate-200">
                        {agent.name}
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-0.5 leading-normal">
                        {agent.description}
                      </p>
                    </div>
                  </div>

                  <span
                    className="status text-[9px] font-mono font-medium px-2 py-0.5 rounded border uppercase tracking-wider shrink-0 ml-2"
                    style={{
                      color: STATUS[statusKey].color,
                      borderColor: `${STATUS[statusKey].color}33`,
                      backgroundColor: `${STATUS[statusKey].color}11`,
                    }}
                  >
                    {STATUS[statusKey].label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {isLoading && (
          <div className="mt-5 pt-4 border-t border-slate-800">
            <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono mb-1">
              <span>FORGING ENGINEERING REPORT</span>
              <span>{Math.min(activePhase * 17 + 15, 99)}%</span>
            </div>
            <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800/40">
              <div
                className="bg-indigo-600 h-full transition-all duration-500 rounded-full"
                style={{ width: `${Math.min(activePhase * 17 + 15, 99)}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Communication Console */}
      <div className={`xl:col-span-2 card-3d overflow-hidden flex flex-col h-[550px] transition-all duration-300 ${
        isLoading
          ? "border-indigo-500/50 shadow-[0_0_25px_rgba(99,102,241,0.12)]"
          : ""
      }`}>
        <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-indigo-400" />
            <h3 className="text-xs font-semibold text-slate-300 font-mono tracking-wide">
              MULTI-AGENT COLLABORATION LOGS
            </h3>
          </div>
          <span className="text-[10px] font-mono text-slate-500 bg-slate-950 px-2 py-1 border border-slate-800/80 rounded">
            Live Stream
          </span>
        </div>

        {/* Logs terminal */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-xs text-slate-300 leading-relaxed bg-slate-950 scrollbar-thin scrollbar-thumb-slate-800">
          {logs.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center space-y-2 select-none">
              <MessageSquare className="w-8 h-8 text-slate-700 animate-pulse" />
              <p className="font-mono text-[11px]">
                Waiting to begin forge sequence...
              </p>
              <p className="text-[10px] text-slate-600 max-w-xs">
                Upload your code file and click "Analyze Code" to observe agents collaborating in real-time.
              </p>
            </div>
          ) : (
            <>
              {logs.map((log) => {
                let textClass = "text-slate-300";
                let prefix = "●";
                if (log.type === "success") {
                  textClass = "text-emerald-400";
                  prefix = "✔";
                } else if (log.type === "warning") {
                  textClass = "text-amber-400";
                  prefix = "⚠";
                } else if (log.type === "error") {
                  textClass = "text-rose-400";
                  prefix = "✖";
                } else if (log.type === "collaboration") {
                  textClass = "text-indigo-400";
                  prefix = "✦";
                }

                return (
                  <div
                    key={log.id}
                    className="p-2 rounded hover:bg-slate-900/40 transition-colors border-l-2 border-slate-800/40"
                  >
                    <div className="flex items-center justify-between mb-1 text-[10px] text-slate-500">
                      <span className="font-semibold text-slate-400 flex items-center space-x-1">
                        <span className={`mr-1 ${textClass}`}>{prefix}</span>
                        {log.agentName}
                      </span>
                      <span>{log.timestamp}</span>
                    </div>
                    <p className={`whitespace-pre-wrap ${textClass} pl-4 leading-relaxed`}>
                      {log.message}
                    </p>
                  </div>
                );
              })}
              <div ref={consoleEndRef} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
