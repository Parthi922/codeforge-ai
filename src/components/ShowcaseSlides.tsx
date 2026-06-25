import React, { useState, useEffect } from "react";
import { 
  Lock, 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Cpu, 
  Server, 
  Activity, 
  Users, 
  Layers, 
  CheckCircle, 
  Shield, 
  RefreshCw, 
  Workflow, 
  Terminal, 
  Eye, 
  Binary 
} from "lucide-react";
import AgentCollaborationMatrix from "./AgentCollaborationMatrix";

export default function ShowcaseSlides() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const slides = [
    {
      id: "locked-dashboard",
      title: "Dashboard Panel Status & Lock Mechanics",
      tag: "SYSTEM ARCHITECTURE",
      description: "CodeForge AI prevents premature report delivery by securely locking the Review Dashboard until the entire multi-agent cycle evaluates the submitted parameters.",
      icon: <Lock className="w-6 h-6 text-indigo-400" />
    },
    {
      id: "collaboration-logs",
      title: "Multi-Agent Real-time Collaboration Logs",
      tag: "COORDINATED LOGISTICS",
      description: "Monitor parallel agent workstreams, context handoffs, and feedback loops as they build the diagnostic results index simultaneously.",
      icon: <Activity className="w-6 h-6 text-emerald-400" />
    },
    {
      id: "collaboration-matrix",
      title: "Active Agent Collaboration Matrix",
      tag: "INTER-DEPENDENCY GRAPH",
      description: "A comprehensive topology of security compliance signals, code style handoffs, and architectural evaluations mapped live between specialist nodes.",
      icon: <Workflow className="w-6 h-6 text-fuchsia-400" />
    }
  ];

  // Autoplay intervals
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="space-y-6">
      {/* Slide Deck Main Container */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-4 flex items-center space-x-2">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 transition-all border border-slate-700/50 hover:scale-105 active:scale-95"
            title={isPlaying ? "Pause Slideshow" : "Play Slideshow"}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-500/20 uppercase tracking-widest animate-pulse">
            Slide Mode
          </span>
        </div>

        {/* Header Tag */}
        <div className="flex items-center space-x-2.5 mb-2">
          {slides[currentSlide].icon}
          <div>
            <span className="text-[9px] font-bold text-indigo-400 tracking-widest uppercase block">
              {slides[currentSlide].tag}
            </span>
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
              {slides[currentSlide].title}
            </h3>
          </div>
        </div>

        <p className="text-xs text-slate-400 max-w-3xl leading-normal mb-6">
          {slides[currentSlide].description}
        </p>

        {/* Dynamic Presentation Window based on active slide */}
        <div className="min-h-[280px] flex items-center justify-center p-2 rounded-xl bg-slate-950/75 border border-slate-800/80 depth-3d-box relative overflow-hidden">
          
          {/* SLIDE 1: LOCKED STATE MECHANICS */}
          {currentSlide === 0 && (
            <div className="w-full max-w-lg p-4 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 animate-fade-in">
              <div className="flex-1 space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></div>
                  <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest">
                    ORCHESTRATOR STANDBY
                  </span>
                </div>
                <h4 className="text-xs font-mono text-slate-300 font-bold">
                  Dashboard Lock Parameter:
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[11px] bg-slate-900/60 p-2 rounded border border-slate-800">
                    <span className="text-slate-400">AST Verification</span>
                    <span className="text-amber-400 font-mono">PENDING SUBMISSION</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px] bg-slate-900/60 p-2 rounded border border-slate-800">
                    <span className="text-slate-400">Security Scan Token</span>
                    <span className="text-amber-400 font-mono">AWAITING TRIGGER</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px] bg-slate-900/60 p-2 rounded border border-slate-800">
                    <span className="text-slate-400">Memory Integrity Hash</span>
                    <span className="text-slate-500 font-mono">0x7F...9A8 (VALID)</span>
                  </div>
                </div>
              </div>

              {/* 3D Vault Lock Mock Widget */}
              <div className="w-40 h-40 rounded-full border-4 border-dashed border-indigo-500/30 flex items-center justify-center relative shadow-2xl bg-indigo-950/20 group hover:border-indigo-400/50 transition-all duration-300">
                <div className="absolute inset-2 rounded-full bg-slate-900 border-2 border-slate-800 flex flex-col items-center justify-center shadow-inner">
                  <Lock className="w-8 h-8 text-indigo-400 animate-bounce mb-1" />
                  <span className="text-[9px] font-mono font-bold text-slate-400 tracking-wider">
                    LOCKED
                  </span>
                  <span className="text-[8px] font-mono text-slate-600">
                    SECURE SHELL
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 2: MULTI-AGENT COLLABORATION LOGS */}
          {currentSlide === 1 && (
            <div className="w-full max-w-2xl p-3 flex flex-col space-y-4 relative z-10">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider">
                  ACTIVE PIPELINE STREAM
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  LOAD: <span className="text-emerald-400">4.2%</span>
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 font-mono text-[10px] space-y-2">
                  <div className="text-indigo-400 font-bold">[ORCHESTRATOR] ➜ [REVIEWER]</div>
                  <p className="text-slate-400 leading-relaxed">
                    Analyzing AST structural layers. Code smells catalog matching patterns.
                  </p>
                  <div className="text-[9px] text-slate-600 flex justify-between">
                    <span>STATUS: PIPING</span>
                    <span>LATENCY: 12ms</span>
                  </div>
                </div>

                <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 font-mono text-[10px] space-y-2">
                  <div className="text-emerald-400 font-bold">[DEBUGGER] ➜ [SECURITY]</div>
                  <p className="text-slate-400 leading-relaxed">
                    Sending detected exception trees to OWASP static threat scanners.
                  </p>
                  <div className="text-[9px] text-slate-600 flex justify-between">
                    <span>STATUS: COMPILED</span>
                    <span>LATENCY: 24ms</span>
                  </div>
                </div>
              </div>

              {/* Graphic Flow Indicators */}
              <div className="flex items-center justify-between bg-slate-900/50 p-2.5 rounded border border-slate-800/80 text-[10px] font-mono text-slate-400">
                <div className="flex items-center space-x-2">
                  <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Orchestrator Node</span>
                </div>
                <div className="h-px bg-indigo-500/20 flex-1 mx-4 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-8 h-full bg-indigo-400/80 animate-[slide-right_2s_infinite]"></div>
                </div>
                <div className="flex items-center space-x-2">
                  <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Specialist Agents</span>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 3: AGENT COLLABORATION MATRIX */}
          {currentSlide === 2 && (
            <div className="w-full max-w-2xl p-1 relative z-10">
              <AgentCollaborationMatrix />
            </div>
          )}

          {/* Backdrop matrix code lines decoration */}
          <div className="absolute inset-0 opacity-5 pointer-events-none font-mono text-[8px] overflow-hidden select-none whitespace-pre leading-none p-4">
            {`const analyze = async () => {
  const orchestrator = new OrchestratorNode();
  const reviewer = new AgentReviewer({ mode: 'strict' });
  const debuggerNode = new AgentDebugger({ strategy: 'ast' });
  await orchestrator.bind([reviewer, debuggerNode]);
  return await orchestrator.executePipeline();
}`}
          </div>
        </div>

        {/* Slide Controls Footer Row */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex space-x-1">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index 
                    ? "bg-indigo-500 w-4 shadow-[0_0_8px_rgba(99,102,241,0.6)]" 
                    : "bg-slate-700 hover:bg-slate-600"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center space-x-1.5">
            <button
              onClick={handlePrev}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 transition-all border border-slate-700/60 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[10px] font-mono text-slate-400 px-2 py-1 bg-slate-800/50 rounded border border-slate-800">
              {currentSlide + 1} / {slides.length}
            </span>
            <button
              onClick={handleNext}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 transition-all border border-slate-700/60 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
