# 📝 AI-Powered Resume Builder

An AI-powered resume builder built with **Next.js (frontend)** and **FastAPI (backend)**.  
It allows users to create, edit, and download professional resumes with smart AI suggestions, section reviews, and resume scoring.

---

## 🚀 Features

- ✨ **AI Resume Review** – Get personalized section-wise feedback and suggestions.
- 📊 **Resume Score** – Resume Score with breakdown for each section.
- 🎨 **Templates** – Choose from multiple resume layouts (Modern, Classic, etc).
- ➕ **Dynamic Sections** – Add experiences, education, projects, certifications, and skills.
- ⚡ **FastAPI Backend** – Handles resume analysis and AI integration.
- 🔑 **OpenAI Integration** – Smart analysis powered by LLMs.

---

## 🛠️ Tech Stack

**Frontend**
- **Next.js 14**
- **React**
- **TailwindCSS**
- **shadcn/ui**
- **Lucide Icons**

**Backend**
- **FastAPI**
- **Uvicorn**
- **OpenAI**
- **MongoDB** (for database)

---
## ⚙️ Installation

### Frontend (Next.js)
```
cd frontend
npm install
npm run dev

Runs at: http://localhost:3000

```
### Backend (FastAPI)
```
cd backend
python -m venv venv
venv\Scripts\activate on Windows
pip install -r requirements.txt
uvicorn app.main:app --reload

Runs at: http://localhost:8000
```

### Live Demo

Check out the live demo here: [demo](https://resume-builder-frontend-flame.vercel.app/)