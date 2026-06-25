import React, { useState, useRef } from "react";
import { Upload, FileCode, Terminal, HelpCircle, Code, Layers } from "lucide-react";
import { DEMO_PROJECTS, DemoProject } from "./DemoProjects";

interface CodeUploadCenterProps {
  onAnalyze: (code: string, fileName: string, language: string, demoId?: string) => void;
  isLoading: boolean;
}

export default function CodeUploadCenter({ onAnalyze, isLoading }: CodeUploadCenterProps) {
  const [code, setCode] = useState("");
  const [fileName, setFileName] = useState("untitled.js");
  const [language, setLanguage] = useState("javascript");
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDemoSelect = (demo: DemoProject) => {
    setCode(demo.code);
    setFileName(demo.name);
    setLanguage(demo.language);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    const name = file.name;
    const ext = name.split(".").pop()?.toLowerCase() || "";
    let lang = "javascript";
    if (["ts", "tsx"].includes(ext)) lang = "typescript";
    else if (["py"].includes(ext)) lang = "python";
    else if (["go"].includes(ext)) lang = "go";
    else if (["java"].includes(ext)) lang = "java";
    else if (["cpp", "cc", "h"].includes(ext)) lang = "cpp";
    else if (["cs"].includes(ext)) lang = "csharp";
    else if (["html"].includes(ext)) lang = "html";
    else if (["css"].includes(ext)) lang = "css";

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      setCode(text || "");
      setFileName(name);
      setLanguage(lang);
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleStartAnalysis = () => {
    if (!code.trim()) return;
    // Check if matching a demo
    const matchingDemo = DEMO_PROJECTS.find(d => d.code.trim() === code.trim());
    onAnalyze(code, fileName, language, matchingDemo?.id);
  };

  // Generate line numbers helper
  const lineCount = code.split("\n").length;
  const lineNumbers = Array.from({ length: Math.max(lineCount, 1) }, (_, i) => i + 1);

  return (
    <div id="code-upload-center" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Code Input & Editor */}
      <div className="lg:col-span-2 card-3d overflow-hidden flex flex-col h-[600px]">
        {/* Editor Controls */}
        <div className="bg-slate-950/80 backdrop-blur-md px-4 py-3 border-b border-slate-800/80 flex flex-wrap gap-3 items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              className="ml-3 bg-slate-900/90 text-xs text-slate-300 px-3 py-1.5 rounded-md border border-slate-800 focus:outline-none focus:border-indigo-500/50 font-mono w-48 shadow-inner"
              placeholder="filename.js"
            />
          </div>

          <div className="flex items-center space-x-3">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-slate-900/90 text-xs text-slate-300 px-3 py-1.5 rounded-md border border-slate-800 focus:outline-none focus:border-indigo-500/50 font-mono shadow-inner"
            >
              <option value="javascript">JavaScript</option>
              <option value="typescript">TypeScript</option>
              <option value="python">Python</option>
              <option value="go">Go</option>
              <option value="java">Java</option>
              <option value="csharp">C#</option>
              <option value="cpp">C++</option>
              <option value="html">HTML</option>
              <option value="css">CSS</option>
            </select>

            <button
              onClick={handleStartAnalysis}
              disabled={isLoading || !code.trim()}
              className={`px-5 py-1.5 rounded-md font-bold text-xs flex items-center space-x-2 transition-all ${
                code.trim() && !isLoading
                  ? "button-3d-primary text-white cursor-pointer"
                  : "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50"
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>{isLoading ? "Forging Report..." : "Analyze Code"}</span>
            </button>
          </div>
        </div>

        {/* Editor Workspace */}
        <div className="flex-1 flex overflow-hidden font-mono text-sm leading-relaxed">
          {/* Line Numbers */}
          <div className="w-12 bg-slate-950/50 text-slate-600 text-right pr-3 select-none py-4 border-r border-slate-800 overflow-y-hidden text-xs">
            {lineNumbers.map((num) => (
              <div key={num} className="h-5">
                {num}
              </div>
            ))}
          </div>

          {/* Textarea */}
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 bg-transparent text-slate-300 p-4 resize-none focus:outline-none overflow-y-auto font-mono text-xs focus:ring-0"
            placeholder="// Paste your source code here or drag and drop a file, or select a demo project on the right..."
          />
        </div>
      </div>

      {/* Demo Projects & Upload Area */}
      <div className="flex flex-col space-y-6">
        {/* File Drop Area */}
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={triggerFileSelect}
          className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all h-[180px] ${
            dragActive
              ? "border-indigo-500 bg-indigo-950/10"
              : "border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/60"
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept=".js,.jsx,.ts,.tsx,.py,.go,.java,.cpp,.h,.cs,.html,.css"
          />
          <div className="p-3 bg-slate-800/80 rounded-lg text-slate-400 mb-3 group-hover:text-indigo-400">
            <Upload className="w-6 h-6" />
          </div>
          <p className="text-xs font-semibold text-slate-300">
            Drag & drop file or <span className="text-indigo-400">browse</span>
          </p>
          <p className="text-[10px] text-slate-500 mt-1 font-mono">
            Supports JS, TS, Python, Go, Java, C++ & C#
          </p>
        </div>

        {/* Premium Sandbox Demo Selection */}
        <div className="card-3d p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Layers className="w-4 h-4 text-indigo-400" />
              <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                Select Sandbox Target
              </h3>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              No code on hand? Choose a high-fidelity buggy template to preview CodeForge's multi-agent intelligence instantly:
            </p>

            <div className="space-y-3">
              {DEMO_PROJECTS.map((demo) => {
                const isSelected = code.trim() === demo.code.trim();
                return (
                  <button
                    key={demo.id}
                    onClick={() => handleDemoSelect(demo)}
                    className={`w-full text-left p-3.5 rounded-lg border text-xs transition-all flex flex-col ${
                      isSelected
                        ? "border-indigo-500 bg-indigo-950/20 text-slate-200"
                        : "border-slate-800 bg-slate-950/40 hover:border-slate-700 hover:bg-slate-950/60 text-slate-400"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-mono font-medium text-slate-200 flex items-center">
                        <FileCode className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
                        {demo.name}
                      </span>
                      <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 bg-slate-800 text-slate-400 rounded">
                        {demo.language}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-normal line-clamp-2">
                      {demo.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-start space-x-2 text-[11px] text-slate-500">
            <HelpCircle className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
            <p>
              The Orchestrator Agent will coordinate work across 6 specialized sub-agents and generate a unified system health assessment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
