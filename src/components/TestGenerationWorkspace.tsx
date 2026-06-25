import React, { useState } from "react";
import { Code, Check, Copy, Beaker, HelpCircle, Terminal } from "lucide-react";
import { TestSuiteCase } from "../types";

interface TestGenerationWorkspaceProps {
  framework: string;
  testCases: TestSuiteCase[];
}

export default function TestGenerationWorkspace({ framework, testCases }: TestGenerationWorkspaceProps) {
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Initialize active case if not set
  if (testCases.length > 0 && !activeCaseId) {
    setActiveCaseId(testCases[0].id);
  }

  const activeCase = testCases.find((c) => c.id === activeCaseId) || testCases[0];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="test-generation-workspace" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column: Test Cases directory */}
      <div className="card-3d p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider flex items-center">
              <Beaker className="w-4 h-4 mr-1.5 text-indigo-400" />
              Generated Test Suites
            </h3>
            <span className="text-[10px] font-mono bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded border border-indigo-800/40 font-semibold uppercase">
              {framework}
            </span>
          </div>

          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
            The Test Architect analyzes logical branches, functions, and boundary conditions to build comprehensive unit and edge tests:
          </p>

          {testCases.length === 0 ? (
            <div className="text-center p-6 text-slate-600 text-xs font-mono">
              No test cases compiled yet.
            </div>
          ) : (
            <div className="space-y-2.5">
              {testCases.map((tc) => {
                const isActive = tc.id === activeCaseId;
                return (
                  <button
                    key={tc.id}
                    onClick={() => setActiveCaseId(tc.id)}
                    className={`w-full text-left p-3 rounded-lg border text-xs transition-all flex flex-col ${
                      isActive
                        ? "border-indigo-500 bg-indigo-950/20 text-slate-200"
                        : "border-slate-800 bg-slate-950/40 hover:border-slate-700 hover:bg-slate-950/60 text-slate-400"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-mono font-medium text-slate-200">
                        {tc.name}
                      </span>
                      <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 bg-slate-800 text-slate-400 rounded">
                        {tc.type}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-normal">
                      {tc.description}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-5 pt-3 border-t border-slate-800/60 text-[10px] text-slate-500 flex items-start space-x-2 leading-normal">
          <HelpCircle className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
          <p>
            You can copy these codes straight into your test files. They are set up specifically to target edge cases, avoiding division-by-zero errors and unhandled exceptions.
          </p>
        </div>
      </div>

      {/* Right Column: Code Display */}
      <div className="lg:col-span-2 card-3d overflow-hidden flex flex-col h-[550px]">
        {activeCase ? (
          <>
            {/* Header controls */}
            <div className="bg-slate-900/90 px-5 py-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-indigo-400" />
                <h4 className="text-xs font-mono text-slate-300 truncate">
                  {activeCase.name} ({framework})
                </h4>
              </div>

              <button
                onClick={() => handleCopy(activeCase.testCode)}
                className="button-3d-primary px-4 py-1.5 text-white rounded font-bold text-xs flex items-center space-x-2 transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied Code</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Test Code</span>
                  </>
                )}
              </button>
            </div>

            {/* Test description info banner */}
            <div className="bg-slate-900/40 p-4 border-b border-slate-800/60 text-xs">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">
                Test Case Description
              </span>
              <p className="text-slate-300 leading-relaxed font-sans">
                {activeCase.description}
              </p>
            </div>

            {/* Code pane */}
            <div className="flex-1 overflow-auto p-5 font-mono text-xs text-slate-300 leading-relaxed select-text bg-slate-950">
              <pre className="text-indigo-200 leading-normal">
                <code>{activeCase.testCode}</code>
              </pre>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-500 text-center p-6 space-y-2">
            <Code className="w-8 h-8 text-slate-700 animate-pulse" />
            <p className="font-mono text-xs">No active test case selected.</p>
          </div>
        )}
      </div>
    </div>
  );
}
