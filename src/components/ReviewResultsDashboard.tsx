import React from "react";
import { Shield, Eye, Bug, Code, Sparkles, FileCheck, CheckCircle2, AlertTriangle, Info } from "lucide-react";
import { FinalReport } from "../types";

interface ReviewResultsDashboardProps {
  report: FinalReport;
}

export default function ReviewResultsDashboard({ report }: ReviewResultsDashboardProps) {
  const { score, summary, fileName, language, review, debug, security, test, refactoring, documentation } = report;

  // Determine score color grade
  let scoreColor = "text-rose-500 stroke-rose-500/20";
  let scoreLabel = "Critical";
  let bgGradient = "from-rose-500/10 to-transparent border-rose-500/20";

  if (score >= 85) {
    scoreColor = "text-emerald-500 stroke-emerald-500/20";
    scoreLabel = "Excellent";
    bgGradient = "from-emerald-500/10 to-transparent border-emerald-500/20";
  } else if (score >= 65) {
    scoreColor = "text-sky-500 stroke-sky-500/20";
    scoreLabel = "Good";
    bgGradient = "from-sky-500/10 to-transparent border-sky-500/20";
  } else if (score >= 45) {
    scoreColor = "text-amber-500 stroke-amber-500/20";
    scoreLabel = "Fair";
    bgGradient = "from-amber-500/10 to-transparent border-amber-500/20";
  }

  // Calculate SVGs stroke dashoffset
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  // Compute stats densities
  const highBugs = debug.bugs.filter((b) => b.severity === "high").length;
  const medBugs = debug.bugs.filter((b) => b.severity === "medium").length;
  const lowBugs = debug.bugs.filter((b) => b.severity === "low").length;

  const highSec = security.vulnerabilities.filter((v) => v.severity === "high").length;
  const medSec = security.vulnerabilities.filter((v) => v.severity === "medium").length;
  const lowSec = security.vulnerabilities.filter((v) => v.severity === "low").length;

  return (
    <div id="review-results-dashboard" className="space-y-6">
      {/* Top Banner Executive Row */}
      <div className={`card-3d p-6 bg-gradient-to-br ${bgGradient} grid grid-cols-1 md:grid-cols-4 gap-6 items-center`}>
        {/* Quality Score circular radial */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              {/* Underlay */}
              <circle
                cx="64"
                cy="64"
                r={radius}
                className="stroke-slate-800"
                strokeWidth="8"
                fill="transparent"
              />
              {/* Progress */}
              <circle
                cx="64"
                cy="64"
                r={radius}
                className={scoreColor}
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-bold text-white font-mono">{score}</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                Health Score
              </span>
            </div>
          </div>
          <span className={`mt-3 text-xs font-semibold px-2.5 py-0.5 rounded-full uppercase border font-mono ${scoreColor} bg-slate-950/40 border-current`}>
            {scoreLabel}
          </span>
        </div>

        {/* Executive Summary */}
        <div className="md:col-span-3 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-lg font-bold text-slate-100 flex items-center">
              <FileCheck className="w-5 h-5 mr-2 text-indigo-400" />
              Engineering Quality Report
            </h2>
            <span className="text-xs font-mono bg-slate-800 text-slate-300 px-2 py-1 rounded">
              {fileName} ({language.toUpperCase()})
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-sans">
            {summary}
          </p>
          <div className="flex flex-wrap gap-4 pt-2 text-[11px] font-mono text-slate-400">
            <div>
              Readability: <span className="text-white font-bold">{review.readabilityScore}%</span>
            </div>
            <div>
              Standards: <span className="text-white font-bold">{review.standardsScore}%</span>
            </div>
            <div>
              Generated Tests: <span className="text-emerald-400 font-bold">{test.testCases?.length || 0}</span>
            </div>
            <div>
              Refactoring Actions: <span className="text-purple-400 font-bold">{refactoring.suggestions?.length || 0}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics breakdown matrix cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Code smells issues count */}
        <div className="card-3d p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-1">
              Code Smells
            </span>
            <span className="text-2xl font-bold font-mono text-white">
              {review.issues.length}
            </span>
          </div>
          <div className="p-3 bg-sky-500/10 border border-sky-500/20 text-sky-400 rounded-lg">
            <Eye className="w-5 h-5" />
          </div>
        </div>

        {/* Logical bugs count */}
        <div className="card-3d p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-1">
              Logical Bugs
            </span>
            <span className="text-2xl font-bold font-mono text-white">
              {debug.bugs.length}
            </span>
          </div>
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-lg">
            <Bug className="w-5 h-5" />
          </div>
        </div>

        {/* Security threats count */}
        <div className="card-3d p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-1">
              Security Vulnerabilities
            </span>
            <span className="text-2xl font-bold font-mono text-white">
              {security.vulnerabilities.length}
            </span>
          </div>
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg">
            <Shield className="w-5 h-5" />
          </div>
        </div>

        {/* Test coverage helper */}
        <div className="card-3d p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-1">
              Refactorings Found
            </span>
            <span className="text-2xl font-bold font-mono text-white">
              {refactoring.suggestions.length}
            </span>
          </div>
          <div className="p-3 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Grid of details: Severity Distribution & Standard Health */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Severity Distribution */}
        <div className="card-3d p-5">
          <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-4 flex items-center">
            <AlertTriangle className="w-4 h-4 mr-1.5 text-amber-400" />
            Severity Density Matrix
          </h3>
          <div className="space-y-4">
            {/* High Severity Row */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-rose-400 font-bold flex items-center">
                  <span className="w-2 h-2 rounded-full bg-rose-500 mr-2"></span>
                  High Alert Risks
                </span>
                <span className="text-slate-300">
                  {highBugs + highSec} items
                </span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800/60 flex">
                <div
                  className="bg-rose-500 h-full rounded-l-full"
                  style={{ width: `${Math.max(((highBugs + highSec) / (debug.bugs.length + security.vulnerabilities.length || 1)) * 100, 4)}%` }}
                ></div>
              </div>
            </div>

            {/* Medium Severity Row */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-amber-400 font-bold flex items-center">
                  <span className="w-2 h-2 rounded-full bg-amber-500 mr-2"></span>
                  Medium Alert Risks
                </span>
                <span className="text-slate-300">
                  {medBugs + medSec} items
                </span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800/60">
                <div
                  className="bg-amber-500 h-full rounded-full"
                  style={{ width: `${Math.max(((medBugs + medSec) / (debug.bugs.length + security.vulnerabilities.length || 1)) * 100, 4)}%` }}
                ></div>
              </div>
            </div>

            {/* Low Severity Row */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-sky-400 font-bold flex items-center">
                  <span className="w-2 h-2 rounded-full bg-sky-500 mr-2"></span>
                  Low Alert Risks
                </span>
                <span className="text-slate-300">
                  {lowBugs + lowSec} items
                </span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800/60">
                <div
                  className="bg-sky-500 h-full rounded-full"
                  style={{ width: `${Math.max(((lowBugs + lowSec) / (debug.bugs.length + security.vulnerabilities.length || 1)) * 100, 4)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Quality Assessment Breakdown */}
        <div className="card-3d p-5">
          <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-4 flex items-center">
            <CheckCircle2 className="w-4 h-4 mr-1.5 text-indigo-400" />
            Standards compliance Index
          </h3>
          <div className="space-y-4">
            {/* Readability Indicator */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5 font-mono">
                <span className="text-slate-300">Readability & Comprehensibility</span>
                <span className="text-white font-bold">{review.readabilityScore}%</span>
              </div>
              <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800/40">
                <div
                  className="bg-indigo-600 h-full rounded-full"
                  style={{ width: `${review.readabilityScore}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-500 mt-1 leading-normal">
                Reflected by functional modularity, naming styling, spacing variables, and formatting index.
              </p>
            </div>

            {/* Coding Standards Indicator */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5 font-mono">
                <span className="text-slate-300">Coding Standards & Best Practices</span>
                <span className="text-white font-bold">{review.standardsScore}%</span>
              </div>
              <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800/40">
                <div
                  className="bg-indigo-600 h-full rounded-full"
                  style={{ width: `${review.standardsScore}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-500 mt-1 leading-normal">
                Reflected by architecture logic pattern adherence, modular bindings, and static syntax structures.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Code Smell Issues Panel */}
      <div className="card-3d overflow-hidden">
        <div className="bg-slate-950 px-5 py-4 border-b border-slate-800/80 flex items-center">
          <Eye className="w-4 h-4 mr-2 text-indigo-400" />
          <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
            Detected Code Smells & Architectural Issues
          </h3>
        </div>

        {review.issues.length === 0 ? (
          <div className="p-6 text-center text-slate-500 text-xs">
            No code smells found! Code review agent has approved code compliance.
          </div>
        ) : (
          <div className="divide-y divide-slate-800/50">
            {review.issues.map((issue) => {
              const badgeColors =
                issue.severity === "high"
                  ? "text-rose-400 border-rose-500/20 bg-rose-500/5"
                  : issue.severity === "medium"
                  ? "text-amber-400 border-amber-500/20 bg-amber-500/5"
                  : "text-sky-400 border-sky-500/20 bg-sky-500/5";

              return (
                <div key={issue.id} className="p-5 hover:bg-slate-950/20 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div className="flex items-center space-x-2.5">
                      <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded border ${badgeColors}`}>
                        {issue.severity}
                      </span>
                      <h4 className="text-xs font-semibold text-slate-200">{issue.title}</h4>
                      <span className="text-[10px] font-mono text-slate-500">
                        {issue.type} • {issue.file}{issue.line ? `:L${issue.line}` : ""}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-3">{issue.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/40 p-3 rounded-lg border border-slate-800/40 text-[11px] font-sans">
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">Impact Analysis</span>
                      <p className="text-slate-300 leading-relaxed">{issue.impact}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">Recommendation Fix</span>
                      <p className="text-emerald-400 leading-relaxed">{issue.recommendation}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
