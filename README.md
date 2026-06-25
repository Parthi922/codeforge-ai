# CodeForge AI 🚀

### Multi-Agent Code Review & Debugging System

**CodeForge AI** is an AI-powered software engineering assistant that uses a team of specialized AI agents to automatically review code, detect bugs, identify security vulnerabilities, generate tests, and create documentation.

Built with **Google Gemini** and **Google ADK**, the platform demonstrates how multiple AI agents can collaborate to solve real-world software engineering challenges.

---

## Problem Statement

Developers spend a significant amount of time reviewing code, debugging issues, writing tests, checking security vulnerabilities, and maintaining documentation. These tasks are often repetitive and require expertise across multiple domains.

CodeForge AI automates these engineering workflows through a collaborative multi-agent system, helping developers improve software quality and productivity.

---

## Solution Overview

CodeForge AI acts like an AI-powered software engineering team.

Instead of using a single AI model, the system uses multiple specialized agents coordinated by an Orchestrator Agent. Each agent focuses on a specific task and contributes to a comprehensive engineering report.

The platform can:

* Review code quality
* Detect bugs and logical errors
* Identify security vulnerabilities
* Generate test cases
* Create documentation
* Maintain project memory
* Provide actionable engineering recommendations

---

## Multi-Agent Architecture

### Orchestrator Agent

Coordinates all agents and manages workflow execution.

### Code Review Agent

Analyzes code quality, readability, maintainability, and best practices.

### Debug Agent

Detects bugs, logical errors, runtime issues, and edge cases.

### Security Agent

Identifies vulnerabilities, insecure coding patterns, and security risks.

### Test Generation Agent

Creates unit tests and edge-case scenarios automatically.

### Documentation Agent

Generates README content, code explanations, and developer documentation.

### Memory Agent

Stores historical findings, recurring issues, and project context.

---

## Workflow

```text
User Uploads Code

        ↓

Orchestrator Agent

        ↓

Code Review Agent

        ↓

Debug Agent

        ↓

Security Agent

        ↓

Test Generation Agent

        ↓

Documentation Agent

        ↓

Memory Agent

        ↓

Final Engineering Report
```

---

## Features

✅ Automated Code Review

✅ Intelligent Bug Detection

✅ Security Vulnerability Analysis

✅ AI Test Case Generation

✅ Documentation Generation

✅ Project Memory and Context Tracking

✅ Multi-Agent Collaboration

✅ Agent Activity Dashboard

---

## Technology Stack

### Frontend

* React
* Next.js
* Tailwind CSS
* TypeScript

### Backend

* FastAPI
* Python

### AI

* Google Gemini 2.5 Flash
* Google ADK (Agent Development Kit)

### Database

* Firebase Firestore
* SQLite

### Deployment

* Firebase Hosting
* Google Cloud Run

---

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/codeforge-ai.git
cd codeforge-ai
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Backend:

```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

---

## Project Structure

```text
codeforge-ai/

├── agents/
│   ├── orchestratorAgent.ts
│   ├── reviewAgent.ts
│   ├── debugAgent.ts
│   ├── securityAgent.ts
│   ├── testAgent.ts
│   ├── documentationAgent.ts
│   └── memoryAgent.ts
│
├── frontend/
│
├── backend/
│
├── docs/
│
├── README.md
│
└── package.json
```

---

## Example Use Case

### Input

```python
def divide(a,b):
    return a/b
```

### AI Findings

* Possible division-by-zero error detected
* Recommend input validation
* Generate unit tests
* Create function documentation

### Suggested Fix

```python
def divide(a,b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a/b
```

---

## Future Improvements

* GitHub Repository Integration
* Pull Request Reviews
* CI/CD Analysis
* Team Collaboration Features
* Code Quality Scoring
* Multi-Language Support
* Real-Time Agent Monitoring

---

## Impact

CodeForge AI demonstrates how multi-agent AI systems can automate software engineering workflows, reduce development time, improve code quality, and help developers build more secure and reliable applications.

---

## Kaggle AI Agents Capstone Project

This project was developed as part of the Kaggle 5-Day AI Agents Intensive Course with Google and showcases agent orchestration, collaboration, memory, reasoning, and workflow automation using Google ADK and Gemini.
