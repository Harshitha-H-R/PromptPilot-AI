# 🚀 PromptPilot AI

**PromptPilot AI** is an AI-powered Prompt Engineering Assistant that transforms simple user ideas into highly structured, professional prompts for Large Language Models (LLMs) like ChatGPT, Gemini, Claude, and others.

Instead of answering user queries directly, PromptPilot AI generates optimized prompts that can be used with any AI model, helping users achieve more accurate, detailed, and context-aware results.

---

## 🌐 Live Demo

### 🖥️ Frontend
https://prompt-pilot-ai-uwi9.vercel.app/

### ⚙️ Backend API
https://promptpilot-ai-kux6.onrender.com/

### 📖 API Documentation (Swagger UI)
https://promptpilot-ai-kux6.onrender.com/docs#/

---

# ✨ Features

- 🤖 AI-powered prompt optimization
- 🧠 Converts rough ideas into professional prompts
- 🎯 Three optimization levels
  - Basic
  - Advanced
  - Expert
- 📂 Multiple prompt categories
  - General
  - Coding
  - Academic
  - Research
  - Marketing
  - Business
  - Creative Writing
- ⚡ FastAPI backend
- 🎨 Modern React + Tailwind frontend
- 🌍 Responsive UI
- 🔒 Safe prompt generation
- 📋 One-click copy prompt functionality
- ☁️ Fully deployed on Render and Vercel

---

# 🛠️ Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- Axios

## Backend

- FastAPI
- Python
- Google Gemini API
- Pydantic
- Uvicorn

## Deployment

- Vercel (Frontend)
- Render (Backend)

---

# 📁 Project Structure

```
PromptPilot-AI
│
├── backend
│   ├── app
│   │   ├── routes
│   │   ├── services
│   │   ├── models.py
│   │   └── main.py
│   ├── prompts
│   ├── requirements.txt
│   └── .env
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── pages
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/Harshitha-H-R/PromptPilot-AI.git

cd PromptPilot-AI
```

---

# Backend Setup

```bash
cd backend

python -m venv venv

source venv/bin/activate
```

Windows

```bash
venv\Scripts\activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Create `.env`

```env
GEMINI_API_KEY=YOUR_API_KEY
```

Run backend

```bash
uvicorn app.main:app --reload
```

Backend runs at

```
http://localhost:8000
```

---

# Frontend Setup

```bash
cd frontend

npm install
```

Run

```bash
npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

# API Endpoint

## Generate Prompt

```
POST /generate
```

Example Request

```json
{
  "user_input": "Write a LinkedIn post about Artificial Intelligence",
  "optimization_level": "advanced",
  "category": "general"
}
```

Example Response

```json
{
  "response": "You are an expert content strategist..."
}
```

---

# Workflow

```
User Input

        ↓

React Frontend

        ↓

Axios Request

        ↓

FastAPI Backend

        ↓

Gemini API

        ↓

Optimized Prompt

        ↓

Frontend Display
```

---

# Screenshots

Add screenshots of:

- Home Page
- Prompt Generation
- Swagger API
- Mobile View

---

# Future Improvements

- Prompt history
- User authentication
- Export prompts
- Prompt templates
- Dark mode customization
- Multi-language support
- Prompt rating system

---

# Author

**Harshitha H R**

B.Tech Electrical & Electronics Engineering

Presidency University, Bengaluru

GitHub:
https://github.com/Harshitha-H-R

---

# License

This project is developed for educational and research purposes.

MIT License.
