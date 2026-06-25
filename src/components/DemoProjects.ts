export interface DemoProject {
  id: string;
  name: string;
  language: string;
  code: string;
  description: string;
}

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: "express-auth-vuln",
    name: "auth-server.js (Node.js/Express)",
    language: "javascript",
    description: "An API server containing SQL injections, path traversals, hardcoded secrets, and unsafe eval() usage.",
    code: `const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const app = express();

app.use(express.json());

// CRITICAL: Hardcoded AWS secret key and session token
const AWS_SECRET_KEY = "AKIAIOSFODNN7EXAMPLE/wJalrXUtnFEMI/K7MDENG/bPxRfiCY";
const JWT_SECRET = "super-secret-12345-never-share";

const db = new sqlite3.Database(':memory:');

// Create dummy table
db.serialize(() => {
  db.run("CREATE TABLE users (id INT, username TEXT, password TEXT, role TEXT)");
  db.run("INSERT INTO users VALUES (1, 'admin', 'admin1234', 'admin')");
  db.run("INSERT INTO users VALUES (2, 'user', 'password', 'member')");
});

// VULNERABILITY 1: SQL Injection risk
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  // Directly concatenating user inputs - SQL injection paradise!
  const query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'";
  
  db.get(query, (err, row) => {
    if (err) {
      // Leaking system error messages to users
      res.status(500).json({ error: err.message, queryCompiled: query });
    } else if (row) {
      res.json({ message: "Login successful!", user: { id: row.id, username: row.username, role: row.role } });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });
});

// VULNERABILITY 2: Path Traversal vulnerability
app.get('/api/view-doc', (req, res) => {
  const file = req.query.file;
  
  // Directly reading filesystem without sanitization or checking boundaries
  const filePath = "/var/www/docs/" + file;
  
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      // High leakage of path information
      res.status(404).json({ error: "File not found: " + filePath });
    } else {
      res.send(data);
    }
  });
});

// VULNERABILITY 3: Unsafe use of eval()
app.post('/api/calculate', (req, res) => {
  const { formula } = req.body;
  try {
    // eval is evil - allows Remote Code Execution (RCE)
    const result = eval(formula);
    res.json({ result });
  } catch (err) {
    res.status(400).json({ error: "Calculation failed", details: err.message });
  }
});

// BUG: Possible crash if port is occupied or unhandled exception
process.on('uncaughtException', (err) => {
  // Missing log aggregation, simple process exit can cause infinite down time
  console.log("Something broke silently...", err);
});

app.listen(3000, () => {
  console.log("Server listening on port 3000");
});
`
  },
  {
    id: "react-infinite-render",
    name: "TimerComponent.tsx (React)",
    language: "typescript",
    description: "A React hook and timer dashboard component with rendering loops, closures bugs, and memory leaks.",
    code: `import React, { useState, useEffect, useCallback } from 'react';

export default function TimerComponent() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [userProfile, setUserProfile] = useState({ name: "Guest", preferences: {} });

  // BUG 1: Infinite re-render loop
  // Updating state 'logs' inside useEffect without a proper guard or dependent array
  useEffect(() => {
    setLogs([...logs, "Timer initialized at: " + new Date().toLocaleTimeString()]);
  }, [logs]); // Logs dependency creates an infinite feedback loop!

  // BUG 2: Closed-over variables and memory leak in setInterval
  useEffect(() => {
    let intervalId: any = null;
    if (isRunning) {
      intervalId = setInterval(() => {
        // Missing the functional update form (seconds => seconds + 1)
        // This will capture a stale 'seconds' value of 0 and keep setting it to 1
        setSeconds(seconds + 1);
      }, 1000);
    }
    
    // BUG 3: Missing cleanup function in useEffect if isRunning is false!
    // This leaks intervals when isRunning toggles frequently
  }, [isRunning]); 

  // CODE SMELL: Heavy computation inside component render without useMemo
  const calculatePrimes = () => {
    const primes = [];
    for (let i = 2; i < 50000; i++) {
      let isPrime = true;
      for (let j = 2; j <= Math.sqrt(i); j++) {
        if (i % j === 0) {
          isPrime = false;
          break;
        }
      }
      if (isPrime) primes.push(i);
    }
    return primes.length;
  };

  const primeCount = calculatePrimes();

  return (
    <div className="p-6 bg-slate-950 text-white rounded-xl">
      <h1 className="text-2xl font-bold">Forge Timer Dashboard</h1>
      <p className="mt-2 text-slate-400">Time elapsed: {seconds} seconds</p>
      <div className="mt-4 flex space-x-2">
        <button 
          onClick={() => setIsRunning(true)}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded"
        >
          Start
        </button>
        <button 
          onClick={() => setIsRunning(false)}
          className="px-4 py-2 bg-rose-600 hover:bg-rose-500 rounded"
        >
          Stop
        </button>
        <button 
          onClick={() => setSeconds(0)}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded"
        >
          Reset
        </button>
      </div>

      <div className="mt-6 border-t border-slate-800 pt-4">
        <h3 className="font-semibold text-amber-400">Computed Stats:</h3>
        <p className="text-sm">Found {primeCount} prime numbers in loop.</p>
      </div>

      <div className="mt-4">
        <h3 className="font-semibold text-slate-300">Activity Logs ({logs.length}):</h3>
        <div className="max-h-40 overflow-y-auto mt-2 bg-slate-900 p-2 rounded text-xs font-mono">
          {logs.map((log, index) => (
            <div key={index} className="text-slate-400">{log}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
`
  },
  {
    id: "python-recursive-math",
    name: "fibonacci_calc.py (Python)",
    language: "python",
    description: "An unoptimized calculation module with stack overflow errors, missing division-by-zero checks, and zero documentation.",
    code: `# Unoptimized code with zero comments, types or docstrings
def compute_metrics(x, y):
    # BUG 1: Potential Division by Zero
    ratio = x / y
    
    # CODE SMELL: Redundant type checks and nested conditions
    if type(x) == int or type(x) == float:
        if type(y) == int or type(y) == float:
            if x > 0:
                if y > 0:
                    print("Positive arguments")
                    
    # BUG 2: Extremely inefficient recursive Fibonacci with stack overflow risk
    # No memoization, easily causes stack overflow on values > 35
    def recursive_fib(n):
        if n <= 0:
            return 0
        elif n == 1:
            return 1
        else:
            return recursive_fib(n - 1) + recursive_fib(n - 2)
            
    fib_val = recursive_fib(x)
    
    return {
        "division_ratio": ratio,
        "fibonacci_result": fib_val
    }

# Code Smell: global state dependency and manual scripting without if __name__ == '__main__':
data_store = []

def save_to_global_store(data):
    # Mutating global state implicitly
    global data_store
    data_store.append(data)
    print("Saved!")

# Direct call with unsafe negative inputs
result = compute_metrics(35, 0) # This will immediately crash due to zero division!
print(result)
`
  }
];
