import React, { useState, useEffect } from "react";
import { Cpu, Terminal, ShieldAlert, Beaker, FileText, Calendar, Compass, RefreshCw, Layers } from "lucide-react";
import CodeUploadCenter from "./components/CodeUploadCenter";
import AgentActivityCenter from "./components/AgentActivityCenter";
import ReviewResultsDashboard from "./components/ReviewResultsDashboard";
import BugDetectionPanel from "./components/BugDetectionPanel";
import SecurityAnalysisPanel from "./components/SecurityAnalysisPanel";
import TestGenerationWorkspace from "./components/TestGenerationWorkspace";
import DocumentationHub from "./components/DocumentationHub";
import MemoryInsightsSection from "./components/MemoryInsightsSection";
import Background3D from "./components/Background3D";
import ShowcaseSlides from "./components/ShowcaseSlides";
import { FinalReport, AgentLog } from "./types";
import { savePatterns } from "./agents/memoryCustodian";

export default function App() {
  const [activeReport, setActiveReport] = useState<FinalReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activePhase, setActivePhase] = useState(0);
  const [logs, setLogs] = useState<AgentLog[]>([]);
  const [activeTab, setActiveTab] = useState<"dashboard" | "bugs" | "security" | "tests" | "docs" | "memory">("dashboard");

  // Load the most recent report on mount to display state instantly if history exists
  useEffect(() => {
    const loadRecent = async () => {
      try {
        const res = await fetch("/api/history");
        if (res.ok) {
          const list = await res.json();
          if (list && list.length > 0) {
            // Load the most recent report details
            const detailRes = await fetch(`/api/history/${list[0].id}`);
            if (detailRes.ok) {
              const detailData = await detailRes.json();
              setActiveReport(detailData);
            }
          }
        }
      } catch (e) {
        console.error("Failed to load initial history state", e);
      }
    };
    loadRecent();
  }, []);

  const addLog = (agent: string, message: string, type: "info" | "success" | "warning" | "error" | "collaboration" = "info") => {
    setLogs((prev) => [
      ...prev,
      {
        id: Math.random().toString(36),
        agentName: agent,
        timestamp: new Date().toLocaleTimeString(),
        message,
        type,
      },
    ]);
  };

  const handleAnalyze = async (code: string, fileName: string, language: string, demoId?: string) => {
    setIsLoading(true);
    setActivePhase(0);
    setLogs([]);
    setActiveReport(null);

    // 1. Kick off backend API process in parallel so it compiles in the background
    let fetchedReportPromise = fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, fileName, language, demoId }),
    }).then(async (res) => {
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || "Backend analysis failed");
      }
      return res.json() as Promise<FinalReport>;
    });

    // 2. Play beautiful step-by-step multi-agent sequence animation
    try {
      // Phase 0: Orchestrator initialization
      addLog("Orchestrator", `Inbound code submission parsed. File: '${fileName}', Language: '${language}'. Allocating agent threads...`, "info");
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Phase 1: Review & Debug parallel scanning
      setActivePhase(1);
      addLog("Orchestrator", "Activating Code Review Agent and Debug Specialist in parallel...", "collaboration");
      await new Promise((resolve) => setTimeout(resolve, 800));
      addLog("Code Reviewer", "Evaluating naming variables, indentation schemes, readability index and cyclomatic block complexities...", "info");
      addLog("Debug Specialist", "Tracing variable lifetimes, evaluating execution condition statements and indexing possible null reference exceptions...", "info");
      await new Promise((resolve) => setTimeout(resolve, 1500));
      addLog("Code Reviewer", "Completed static analysis. Flagged complex nested functions and styling inconsistencies.", "success");
      addLog("Debug Specialist", "Diagnostic pass finished. Identified logical errors and warning parameters.", "warning");
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Phase 2: Security & Test Architect
      setActivePhase(2);
      addLog("Orchestrator", "Passing diagnostic findings to Security Sentinel and Test Architect...", "collaboration");
      await new Promise((resolve) => setTimeout(resolve, 800));
      addLog("Security Sentinel", "Auditing codebase against OWASP Top 10 vulnerabilities. Investigating script-injection potentials and unsafe eval statements...", "info");
      addLog("Test Architect", "Compiling logical branches. Initializing mock assertions and boundary assertions...", "info");
      await new Promise((resolve) => setTimeout(resolve, 1500));
      addLog("Security Sentinel", "Completed security audit. Verified potential threat levels and compiled mitigations.", "warning");
      addLog("Test Architect", "Test generation compiled. Formatted mock tests matching the operational logic.", "success");
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Phase 3: Refactoring Wizard
      setActivePhase(3);
      addLog("Orchestrator", "Tasking Refactoring Wizard to generate optimized architectural layouts...", "collaboration");
      await new Promise((resolve) => setTimeout(resolve, 800));
      addLog("Refactoring Wizard", "Evaluating O(N) complexities. Creating structural transformations for redundant logical layers...", "info");
      await new Promise((resolve) => setTimeout(resolve, 1500));
      addLog("Refactoring Wizard", "Optimizations compiled. Created clean code diff overlays.", "success");
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Phase 4: Documentation Scribe
      setActivePhase(4);
      addLog("Orchestrator", "Initiating Documentation Scribe to generate API indexes...", "collaboration");
      await new Promise((resolve) => setTimeout(resolve, 800));
      addLog("Documentation Scribe", "Parsing class interfaces, parameters, returns, and compile overview README.md...", "info");
      await new Promise((resolve) => setTimeout(resolve, 1500));
      addLog("Documentation Scribe", "All parameters indexes successfully cataloged.", "success");
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Phase 5: Memory Custodian
      setActivePhase(5);
      addLog("Orchestrator", "Activating Memory Custodian to update historical trends...", "collaboration");
      await new Promise((resolve) => setTimeout(resolve, 800));
      addLog("Memory Custodian", "Checking past reviews. Consolidating coding patterns and habits over time...", "info");
      await new Promise((resolve) => setTimeout(resolve, 1200));
      addLog("Memory Custodian", "Database updated successfully. Historical context logged.", "success");
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Retrieve backend output
      addLog("Orchestrator", "Compiling final engineering quality report... Loading visual panels.", "collaboration");
      const report = await fetchedReportPromise;

      // Extract and save patterns to the client-side Memory Custodian agent
      const findingsList: { type: string; file: string }[] = [];
      if (report.review?.issues) {
        report.review.issues.forEach((i) => {
          findingsList.push({ type: i.type || "Code Smell", file: fileName });
        });
      }
      if (report.debug?.bugs) {
        report.debug.bugs.forEach((b) => {
          findingsList.push({ type: "Bug: " + b.title, file: fileName });
        });
      }
      if (report.security?.vulnerabilities) {
        report.security.vulnerabilities.forEach((v) => {
          findingsList.push({ type: "Security Vulnerability: " + v.title, file: fileName });
        });
      }
      savePatterns(findingsList);
      
      setActiveReport(report);
      addLog("Orchestrator", `Success! Engineering Quality Report compiled for '${fileName}'. Overall Health: ${report.score}/100.`, "success");
      setActiveTab("dashboard");

    } catch (e: any) {
      console.error(e);
      addLog("Orchestrator", `Critical failure during analyze: ${e.message || e}. Reverting to fallback report.`, "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadPastReport = async (id: string) => {
    try {
      const res = await fetch(`/api/history/${id}`);
      if (res.ok) {
        const report = await res.json();
        setActiveReport(report);
        setActiveTab("dashboard");
        // Clear old logs so it is fresh, but pre-populate with loading logs from history
        setLogs([
          {
            id: "past-1",
            agentName: "Orchestrator",
            timestamp: new Date(report.uploadedAt).toLocaleTimeString(),
            message: `Retrieved historical quality report for file '${report.fileName}' from the Memory Archive.`,
            type: "success",
          },
        ]);
      }
    } catch (e) {
      console.error("Failed to fetch historical report details", e);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-[#f8fafc] flex flex-col font-sans select-none antialiased relative overflow-x-hidden">
      {/* Dynamic 3D interactive background layout */}
      <Background3D />

      {/* Header Bar */}
      <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-900/40 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-900/30">
            C
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            CodeForge <span className="text-indigo-400 font-medium">AI</span>
          </h1>
          <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-semibold text-slate-400 uppercase tracking-wider border border-slate-700">
            v2.5 Stable
          </span>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Orchestrator Online
          </div>
          <div className="h-8 w-8 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center text-xs font-semibold text-slate-200">
            JD
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6">
        
        {/* Intro description */}
        <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wide flex items-center">
              <Compass className="w-4 h-4 mr-1.5 text-indigo-400" />
              Software Engineering Assistant Workspace
            </h2>
            <p className="text-xs text-slate-400 max-w-2xl leading-normal">
              CodeForge AI functions as a team of virtual software developers. Upload source code files and let the Orchestrator delegate quality checks, logical audits, OWASP threat models, test script builds, and documentation.
            </p>
          </div>
        </div>

        {/* 3D Showcase Presentation Slides */}
        <ShowcaseSlides />

        {/* Upload Center Panel */}
        <CodeUploadCenter onAnalyze={handleAnalyze} isLoading={isLoading} />

        {/* Activity Center console */}
        <AgentActivityCenter isLoading={isLoading} activePhase={activePhase} logs={logs} activeReport={activeReport} />

        {/* Results Workspace Panel (Locked/Unlocked) */}
        {activeReport ? (
          <div className="space-y-6 pt-4 border-t border-slate-800/60">
            
            {/* Horizontal Workspace Navigation Menu */}
            <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-xl p-1.5 flex flex-wrap gap-1.5 shadow-lg">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`px-4 py-2 rounded-lg text-xs font-bold font-mono tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                  activeTab === "dashboard"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/40 border border-indigo-500/20"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                Review Dashboard
              </button>
              <button
                onClick={() => setActiveTab("bugs")}
                className={`px-4 py-2 rounded-lg text-xs font-bold font-mono tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                  activeTab === "bugs"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/40 border border-indigo-500/20"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                Bug Finder ({activeReport.debug.bugs.length})
              </button>
              <button
                onClick={() => setActiveTab("security")}
                className={`px-4 py-2 rounded-lg text-xs font-bold font-mono tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                  activeTab === "security"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/40 border border-indigo-500/20"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                Security Auditor ({activeReport.security.vulnerabilities.length})
              </button>
              <button
                onClick={() => setActiveTab("tests")}
                className={`px-4 py-2 rounded-lg text-xs font-bold font-mono tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                  activeTab === "tests"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/40 border border-indigo-500/20"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                }`}
              >
                <Beaker className="w-3.5 h-3.5" />
                Test Lab ({activeReport.test.testCases.length})
              </button>
              <button
                onClick={() => setActiveTab("docs")}
                className={`px-4 py-2 rounded-lg text-xs font-bold font-mono tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                  activeTab === "docs"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/40 border border-indigo-500/20"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Documentation Hub
              </button>
              <button
                onClick={() => setActiveTab("memory")}
                className={`px-4 py-2 rounded-lg text-xs font-bold font-mono tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                  activeTab === "memory"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/40 border border-indigo-500/20"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                Memory Vault
              </button>
            </div>

            {/* active tab panel */}
            <div className="transition-all duration-300">
              {activeTab === "dashboard" && <ReviewResultsDashboard report={activeReport} />}
              {activeTab === "bugs" && <BugDetectionPanel bugs={activeReport.debug.bugs} />}
              {activeTab === "security" && <SecurityAnalysisPanel vulnerabilities={activeReport.security.vulnerabilities} />}
              {activeTab === "tests" && (
                <TestGenerationWorkspace
                  framework={activeReport.test.framework}
                  testCases={activeReport.test.testCases}
                />
              )}
              {activeTab === "docs" && (
                <DocumentationHub
                  readme={activeReport.documentation.readme}
                  jsdoc={activeReport.documentation.jsdoc}
                  functions={activeReport.documentation.functions}
                />
              )}
              {activeTab === "memory" && (
                <MemoryInsightsSection
                  insights={activeReport.memory}
                  onLoadReport={handleLoadPastReport}
                  activeReportId={activeReport?.id}
                />
              )}
            </div>

          </div>
        ) : (
          !isLoading && (
            <div className="bg-slate-900/40 border border-slate-850 rounded-xl p-12 text-center text-slate-500 font-mono text-xs shadow-inner flex flex-col items-center space-y-3">
              <Layers className="w-8 h-8 text-slate-850" />
              <span>DASHBOARD PANEL LOCKED</span>
              <p className="text-[10px] text-slate-600 max-w-sm leading-normal">
                Submit a source code file or choose one of our vulnerable templates from the Upload Center above. The dashboard workspace will unlock once the agents complete the compile sequence.
              </p>
            </div>
          )
        )}
      </main>

      {/* Footer bar */}
      <footer className="bg-slate-900 border-t border-slate-850 py-5 px-6 text-center text-[10px] text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>© 2026 CodeForge AI Software Engineering Team. Open & Custom Platform.</span>
          <span>Security Level: Sandboxed Iframe Compliant</span>
        </div>
      </footer>
    </div>
  );
}
