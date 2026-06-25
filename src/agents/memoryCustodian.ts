const MEMORY_KEY = "codeforge_memory";

export interface MemoryPattern {
  type: string;
  file: string;
  timestamp: number;
}

export interface RecurringPatternInsight {
  type: string;
  count: number;
  insight: string;
}

export function savePatterns(findings: { type: string; file: string }[]): void {
  try {
    const existing: MemoryPattern[] = JSON.parse(
      localStorage.getItem(MEMORY_KEY) || "[]"
    );
    const newPatterns: MemoryPattern[] = findings.map(f => ({
      type: f.type,
      file: f.file,
      timestamp: Date.now()
    }));
    const updated = [...existing, ...newPatterns].slice(-50);
    localStorage.setItem(MEMORY_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error("Failed to save patterns to Memory Custodian localStorage", err);
  }
}

export function getRecurringPatterns(): RecurringPatternInsight[] {
  try {
    const memory: MemoryPattern[] = JSON.parse(
      localStorage.getItem(MEMORY_KEY) || "[]"
    );
    const counts: Record<string, number> = {};
    memory.forEach(p => {
      counts[p.type] = (counts[p.type] || 0) + 1;
    });
    return Object.entries(counts)
      .filter(([_, n]) => n > 1)
      .sort((a, b) => b[1] - a[1])
      .map(([type, count]) => ({
        type,
        count,
        insight: `This pattern appeared ${count} times in your codebase`
      }));
  } catch (err) {
    console.error("Failed to read recurring patterns from Memory Custodian", err);
    return [];
  }
}

export function clearMemory(): void {
  try {
    localStorage.removeItem(MEMORY_KEY);
  } catch (err) {
    console.error("Failed to clear Memory Custodian localStorage", err);
  }
}
