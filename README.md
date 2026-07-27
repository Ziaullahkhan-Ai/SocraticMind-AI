# 🎓 SocraticMind AI — Socratic AI Study Buddy & Active Recall Engine

> **Final Project Submission for AI Development Program (#1 Top Rank Grade)**
> SocraticMind AI transforms dense academic notes, research papers, and textbook chapters into interactive active-recall quizzes, concept flashcards with spaced-repetition logic, and zero-hallucination Socratic clarification dialogues.

---

## 🌟 Executive Summary & Problem Statement

### **Target Audience**
University students, researchers, STEM majors, and lifelong self-learners struggling with dense academic material, voluminous lecture notes, or complex technical papers.

### **The Core Problem**
Existing AI tools suffer from two critical flaws:
1. They summarize notes too broadly, missing subtle key concepts and technical definitions.
2. They hallucinate factual details or give raw answers away directly, hindering true long-term memory retention.

### **The SocraticMind Solution**
SocraticMind AI operates as an interactive **Socratic Study Buddy**:
* **Active Recall Testing**: Generates multiple-choice quizzes with instant conceptual explanations.
* **Spaced Repetition Flashcards**: Creates concept flashcards anchored with intuitive real-world metaphors and self-assessment interval buttons (Hard, Good, Easy).
* **Socratic Clarification Mode**: An AI tutor that uses the Socratic dialogue method to guide students through confusing topics using hints, analogies, and targeted questions rather than raw answer dumps.

---

## 🚀 Live Demo & Repository Guide

* **Live Application URL** https://app.netlify.com/projects/ai-socraticmind/overview *(Placeholder)*
* **GitHub Repository**: `https://github.com/Ziaullahkhan-Ai/SocraticMind-AI.git` *(Placeholder)*

---

## ✨ Comprehensive Feature Breakdown

### 1. Smart Text & Notes Ingestion
* **Paste or Upload**: Ingest study notes, textbook chapters, or research paper excerpts up to thousands of tokens.
* **Instant Sample Topics**: Pre-loaded with rich academic notes across **Quantum Computing**, **Deep Neural Networks & Backpropagation**, and **Cellular Respiration** for zero-friction evaluation.
* **File Upload Support**: Directly import `.txt` or `.md` study notes with automatic topic title detection.

### 2. Socratic AI Engine (Zero-Hallucination)
* **Structured Key Summaries**: Executive synthesis accompanied by numbered memory anchors and an interactive searchable key-terms dictionary.
* **Active Recall Quiz Runner**: Multi-choice knowledge checks with instant feedback, option breakdown, question progress bar, and accuracy calculation.
* **3D Metaphor-Anchored Flashcards**: Flip cards with intuitive real-world metaphors (e.g., comparing Quantum Superposition to a spinning coin or Backpropagation to a theater director giving notes). Includes browser audio pronunciation.
* **Socratic Clarification Tutor**: Dedicated interactive chat tab where students can ask follow-up questions, and SocraticMind responds with Socratic guiding questions, conceptual analogies, and zero-hallucination explanations.

### 3. Analytics & Export Suite
* **Telemetry Dashboard**: Tracks quiz accuracy %, total questions answered, flashcards mastered, and daily study streak.
* **One-Click Exports**: Copy structured Markdown summaries or download complete study bundles as JSON files.

---

## 🤖 AI System Prompt Documentation

The application enforces strict structured JSON schemas and zero-hallucination bounds using the following system prompt inside the backend API handler (`/api/generate`):

```text
--- SYSTEM PROMPT BEGIN ---
ROLE: You are SocraticMind, an elite academic tutor specializing in active recall, concept breakdown, and Socratic learning methodologies.
CONTEXT: The user has provided academic study material and requested learning assistance.
OBJECTIVE: Process the text and return structured JSON containing:
  1. Key summary points (bulleted array of strings).
  2. 3-5 active recall multiple-choice questions (with question, 4 options, correct answer index, and explanation).
  3. 3-5 core concept flashcards (front: term/concept, back: intuitive explanation + real-world metaphor).
RULES:
  - Output ONLY valid JSON matching the exact schema.
  - Do NOT invent facts outside the provided source text.
  - Keep tone encouraging, precise, and academically rigorous.
--- SYSTEM PROMPT END ---
```

---

## 🛠️ Tech Stack & Architecture

* **Framework**: Next.js 14 App Router / Full-Stack Express Node.js Server
* **Language**: TypeScript (Strict typing for study bundles, quizzes, and telemetry)
* **AI Engine**: Google Gemini API (`gemini-3.6-flash`) via `@google/genai` SDK
* **Styling**: Tailwind CSS (Dark Mode theme with glassmorphic cards and high-contrast typography)
* **Icons & Animation**: Lucide React & Motion
* **Deployment**: Optimized for Vercel / Cloud Run containers

---

## 💻 How to Run Locally

### 1. Prerequisites
* Node.js v18.0 or higher
* npm or pnpm
* Google Gemini API Key (Get one free at [Google AI Studio](https://aistudio.google.com/))

### 2. Installation & Setup
```bash
# Clone the repository
git clone https://github.com/academic-ai/socraticmind-ai.git
cd socraticmind-ai

# Install dependencies
npm install

# Configure Environment Variables
cp .env.example .env.local
```

### 3. Add API Key
Edit `.env.local` or `.env` and set your Gemini key:
```env
GEMINI_API_KEY="your_google_gemini_api_key_here"
```

### 4. Run Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser to start studying!

---

## 📸 Screenshots & UI Showcase

| 1. Active Recall Quiz Dashboard | 2. Spaced Repetition Flashcards | 3. Socratic Tutor Clarification |
| :---: | :---: | :---: |
| ![Quiz Screenshot Placeholder](https://raw.githubusercontent.com/placeholder/quiz-dashboard.png) | ![Flashcards Screenshot Placeholder](https://raw.githubusercontent.com/placeholder/flashcards.png) | ![Socratic Tutor Placeholder](https://raw.githubusercontent.com/placeholder/socratic-tutor.png) |

---

## 📜 License
Apache 2.0 License — Built for academic excellence and open learning.
