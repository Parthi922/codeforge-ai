import { GoogleGenAI } from "@google/genai";

const SCRIBE_PROMPT = `You are a Documentation Scribe agent.
You receive source code and analysis findings.
Your job:
1. Write JSDoc comments for every function
2. Generate a README.md with:
   - Project description
   - Installation steps
   - Usage examples
   - Security notes from findings
Output JSON: { jsdoc: string, readme: string }`;

export async function runScribeAgent(code: string, findings: any[]): Promise<{ jsdoc: string; readme: string }> {
  const apiKey = process.env.GEMINI_API_KEY;
  const isKeyReal = apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim().length > 10;

  if (!isKeyReal) {
    console.log("[DocumentationScribe] Using realistic simulated/fallback documentation engine.");
    return generateFallbackDocs(code, findings);
  }

  try {
    console.log("[DocumentationScribe] Initializing Gemini API for Scribe Agent with resilient options...");
    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
    
    const modelsToTry = ["gemini-3.5-flash", "gemini-2.5-flash"];
    let lastError: any = null;
    let responseText: string | undefined = undefined;

    for (const modelName of modelsToTry) {
      let retries = 3;
      let delay = 1000;

      while (retries > 0) {
        try {
          console.log(`[DocumentationScribe] Attempting with model: ${modelName} (${retries} retries remaining)...`);
          const response = await ai.models.generateContent({
            model: modelName,
            contents: [
              {
                role: "user",
                parts: [{ text: `CODE:\n${code}\n\nFINDINGS:\n${JSON.stringify(findings)}` }]
              }
            ],
            config: {
              systemInstruction: SCRIBE_PROMPT,
              responseMimeType: "application/json"
            }
          });

          if (response && response.text) {
            responseText = response.text;
            break;
          }
          throw new Error("Received empty response from Scribe model");
        } catch (err: any) {
          lastError = err;
          const errMsg = err.message || JSON.stringify(err);
          console.warn(`[DocumentationScribe] Attempt with ${modelName} failed: ${errMsg}`);

          const isTransient = errMsg.includes("503") || 
                              errMsg.includes("UNAVAILABLE") || 
                              errMsg.includes("429") || 
                              errMsg.includes("RESOURCE_EXHAUSTED") || 
                              errMsg.includes("demand") ||
                              errMsg.includes("temporary");

          if (isTransient && retries > 1) {
            console.log(`[DocumentationScribe] Transient error detected. Retrying in ${delay}ms...`);
            await new Promise(resolve => setTimeout(resolve, delay));
            delay *= 2;
            retries--;
          } else {
            break;
          }
        }
      }

      if (responseText) {
        break;
      }
    }

    if (!responseText) {
      throw lastError || new Error("All Gemini models failed in Scribe Agent");
    }

    return JSON.parse(responseText.trim());
  } catch (error: any) {
    console.error("[DocumentationScribe] Scribe API call failed, using fallback engine. Error:", error.message || error);
    return generateFallbackDocs(code, findings);
  }
}

function generateFallbackDocs(code: string, findings: any[]): { jsdoc: string; readme: string } {
  // Extract functions from code to make JSDoc dynamic and realistic
  const functionRegex = /(?:function\s+(\w+)|const\s+(\w+)\s*=\s*(?:\([^)]*\)|[^=]+)\s*=>)/g;
  let match;
  const functionNames: string[] = [];
  while ((match = functionRegex.exec(code)) !== null) {
    const name = match[1] || match[2];
    if (name && !functionNames.includes(name)) {
      functionNames.push(name);
    }
  }

  const jsdocComments = functionNames.length > 0 
    ? functionNames.map(name => `/**\n * @function ${name}\n * @description Performs specialized system operation inside code pipeline.\n * @param {any} input - Input argument for ${name}\n * @returns {any} Result of operations\n */`).join("\n\n")
    : `/**\n * @fileoverview Main program segment\n * @description Analyzed workspace code containing system operations.\n */`;

  const securitySection = findings && findings.length > 0
    ? findings.map((f: any) => `- **${f.title || f.name || "Vulnerability"}** [${f.severity || "high"}]: ${f.description || f.threat || "Potential security hazard detected."}`).join("\n")
    : "- No critical security findings recorded in current analysis sweep.";

  const readme = `# Documentation Scribe Generated Guide

## Project Description
A dynamic source code utility analyzed by CodeForge AI team. Synthesizes inter-agent operations, quality scores, and secure validation loops.

## Installation Steps
\`\`\`bash
npm install
npm run dev
\`\`\`

## Usage Examples
\`\`\`javascript
// Initialize modules
const app = require('./module');
console.log("Scribe Agent active");
\`\`\`

## Security Notes & Analysis Insights
${securitySection}

---
*Created by CodeForge Documentation Scribe*`;

  return {
    jsdoc: jsdocComments,
    readme: readme
  };
}
