<div>
  <h1>Personal Portfolio Template</h1>
  <p>A template based on my personal portfolio website — <a href="https://nyinyilinnhtet.me">nyinyilinnhtet.me</a></p>
</div>

This is the open-source template for my personal portfolio website. Fork it, fill in your own information, and make it yours.

## 🔑 Key Features

* **Project Showcase** — Dynamic project cards with a full-page detail view, image gallery, tech stack chips, and GitHub links.
* **RAG-Powered AI Assistant** — A chatbot that answers questions about you based on your information.
* **Linux-Style Terminal** — An interactive terminal emulator (`Termfolio`) with commands like `about`, `projects`, `education`, and `socials`.
* **Dark / Light Theme** — System-preference-aware with a toggle, persisted in `localStorage`.
* **Responsive Design** — Mobile-friendly.

---

## 🛠️ Tech Stack

### Frontend
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)

### Backend & AI
![Python](https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge)
![FAISS](https://img.shields.io/badge/FAISS-Vector_DB-blue?style=for-the-badge)
![Gemini](https://img.shields.io/badge/Google%20Gemini%202.5%20Flash-4285F4?style=for-the-badge&logo=google&logoColor=white)

---

## 🏗️ Architecture

A decoupled static frontend and a Python/FastAPI backend.

- **Frontend** — Vanilla HTML/CSS/JS. Sends chat messages as POST requests to `/api/chat` on the backend.
- **Backend** — FastAPI + Docker. Stateless; deployable anywhere that supports containers or ASGI servers.
- **RAG Pipeline** — LangChain retrieves relevant chunks from `background-info.txt` via a FAISS vector store, then passes them as context to an LLM. The default integration is `langchain_google_genai` (Gemini 2.5 Flash). To swap providers, see the [LangChain integrations docs](https://python.langchain.com/docs/integrations/providers/) — alternatives like `langchain_openai` or `langchain_anthropic` are drop-in replacements with minimal changes to `main.py` and `requirements.txt`.

---

## 🚀 Local Setup

**1. Personalise your content** — update `frontend/index.html`, `frontend/script.js` (`projectsData`, name, terminal commands), and `backend/background-info.txt` with your own information.

**2. Running Backend**

```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
gcloud auth application-default login   # required if using VertexAI
uvicorn main:app --reload --port 8000
```

**3. Running Frontend**

```bash
cd frontend
python -m http.server 5500
```
> Or use [**Live Server**](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) Extenstion if you are on VS Code.

Open `http://localhost:5500`. If you're on VS Code, the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension works great too.

> Set `API_URL` in `frontend/script.js` to `http://localhost:8000/api/chat` and add `http://localhost:5500` to the CORS origins in `backend/main.py`.

---

*Template developed by [Nyi Nyi Linn Htet](https://github.com/lynnhtkk).*
