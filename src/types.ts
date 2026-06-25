export interface CodeReviewIssue {
  id: string;
  title: string;
  type: string; // e.g., "Style", "Readability", "Code Smell", "Complexity"
  file: string;
  line?: number;
  description: string;
  severity: "low" | "medium" | "high";
  impact: string;
  recommendation: string;
}

export interface DebugBug {
  id: string;
  title: string;
  description: string;
  severity: "low" | "medium" | "high";
  line?: number;
  codeSnippet?: string;
  fixSuggested: string;
  rootCause: string;
}

export interface SecurityVulnerability {
  id: string;
  title: string;
  severity: "low" | "medium" | "high";
  description: string;
  threat: string;
  line?: number;
  impact: string;
  mitigation: string;
}

export interface TestSuiteCase {
  id: string;
  name: string;
  type: string; // "Unit" | "Integration" | "Edge Case"
  description: string;
  testCode: string;
}

export interface RefactoringSuggestion {
  id: string;
  originalCode: string;
  improvedCode: string;
  benefit: string;
  difficulty: "easy" | "medium" | "hard";
}

export interface FunctionParam {
  name: string;
  type: string;
  desc: string;
}

export interface FunctionDoc {
  name: string;
  description: string;
  params: FunctionParam[];
  returns: {
    type: string;
    desc: string;
  };
}

export interface MemoryInsights {
  patternsFound: string[];
  evolutionNotes: string;
  recurringIssuesCount: number;
}

export interface AgentLog {
  id: string;
  agentName: string;
  timestamp: string;
  message: string;
  type: "info" | "success" | "warning" | "error" | "collaboration";
}

export interface FinalReport {
  id: string;
  fileName: string;
  language: string;
  uploadedAt: string;
  score: number;
  summary: string;
  review: {
    issues: CodeReviewIssue[];
    readabilityScore: number;
    standardsScore: number;
  };
  debug: {
    bugs: DebugBug[];
  };
  security: {
    vulnerabilities: SecurityVulnerability[];
  };
  test: {
    framework: string;
    testCases: TestSuiteCase[];
  };
  refactoring: {
    suggestions: RefactoringSuggestion[];
  };
  documentation: {
    readme: string;
    jsdoc: string;
    functions: FunctionDoc[];
  };
  memory: MemoryInsights;
}

export interface HistoryRecord {
  id: string;
  fileName: string;
  language: string;
  score: number;
  uploadedAt: string;
  summary: string;
}
