# 🚀 Autonomous Enterprise Document Agent

An enterprise-grade **Multi-Agent AI Document Generation Platform** built using **FastAPI**, **React**, **Groq LLM**, and an autonomous **Planner → Executor → Reflection** workflow.

The system automatically analyzes a user's request, creates an execution plan, generates professional business documents, validates the generated content, and exports the final proposal as a Microsoft Word document.

---

# ✨ Features

- 🤖 Autonomous Multi-Agent Architecture
- 🧠 Planner Agent for task planning
- ⚙️ Executor Agent for content generation
- 🔍 Reflection Agent for quality validation
- 📄 Automatic DOCX document generation
- 🚀 FastAPI REST API
- ⚛️ React Frontend
- 🎨 Modern Enterprise Dashboard
- 📥 One-click document download
- 📊 Workflow visualization
- ✅ Execution Summary
- 🔔 Toast Notifications
- 🎯 Sample AI Project Prompts

---

# 🏗️ Architecture

```

                    React Frontend
                           │
                           ▼
                  FastAPI Backend API
                           │
                    Agent Workflow
                           │
          ┌────────┬────────┬─────────┐
          ▼        ▼        ▼         ▼
      Planner   Executor Reflection Document
       Agent      Agent      Agent    Service
                           │
                           ▼
                    DOCX Generator
                           │
                           ▼
                    Download Endpoint

```

---

# ⚙️ Tech Stack

## Backend

- Python 3.11
- FastAPI
- Uvicorn
- Pydantic
- python-docx
- Groq API

## Frontend

- React
- Vite
- TailwindCSS
- Axios
- React Toastify

## AI

- Groq LLM
- Autonomous Multi-Agent Workflow
- Prompt Engineering

---

# 📂 Project Structure

```

Autonomous-Agent/

│

├── app/

│ ├── agents/

│ │ ├── planner_agent.py

│ │ ├── executor_agent.py

│ │ └── reflection_agent.py

│

│ ├── api/

│ │ └── agent.py

│

│ ├── services/

│ │ ├── llm_service.py

│ │ └── document_service.py

│

│ ├── prompts/

│

│ ├── models/

│

│ ├── output/

│

│ └── workflows/

│

├── frontend/

│ ├── components/

│ ├── services/

│ └── styles/

│

├── requirements.txt

└── README.md

```

---

# 🔄 Multi-Agent Workflow

## 1️⃣ Planner Agent

- Understands the user request
- Breaks the request into executable tasks
- Creates an execution plan

↓

## 2️⃣ Executor Agent

- Generates detailed content
- Executes each task independently
- Produces section-wise output

↓

## 3️⃣ Reflection Agent

- Reviews generated content
- Validates quality
- Requests regeneration if needed

↓

## 4️⃣ Document Service

- Combines all sections
- Creates DOCX document
- Stores generated proposal

↓

## 5️⃣ Download API

Returns the final document to the frontend.

---

# 🖥️ User Interface

The frontend provides

- Modern enterprise dashboard
- Live workflow visualization
- Execution summary
- Download section
- Professional dark theme
- Responsive design

---

# 🚀 Installation

## 1. Clone the Repository

```bash
git clone https://github.com/<YOUR_GITHUB_USERNAME>/Autonomous-Agent.git
cd Autonomous-Agent
```

---

## 2. Backend Setup

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment:

### Windows

```bash
venv\Scripts\activate
```

### Linux / macOS

```bash
source venv/bin/activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file in the project root and add your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

The backend will be available at:

```
http://127.0.0.1:8000
```

Swagger API Documentation:

```
http://127.0.0.1:8000/docs
```

---

## 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

The frontend will run at:

```
http://localhost:5173
```

---

# 📡 API Endpoints

## Generate Proposal

**POST**

```
/agent
```

Example Request:

```json
{
  "request": "Create a project proposal for an AI-powered Hospital Management System."
}
```

---

## Download Generated Document

**GET**

```
/download/{filename}
```

Downloads the generated DOCX proposal.

---

# 🎯 Example Workflow

```
User enters project description
            │
            ▼
Planner Agent creates execution plan
            │
            ▼
Executor Agent generates content
            │
            ▼
Reflection Agent validates quality
            │
            ▼
Document Service creates DOCX
            │
            ▼
Frontend displays execution summary
            │
            ▼
User downloads the proposal
```

---

# 🔮 Future Improvements

- LangGraph-based agent orchestration
- MCP (Model Context Protocol) support
- PDF export
- Docker deployment
- Kubernetes deployment
- User authentication
- Proposal history
- Database integration
- Multi-LLM support (OpenAI, Anthropic, Gemini, Groq)
- Real-time workflow updates using WebSockets

---

# 👨‍💻 Author

**Nikhil Jaiswar**

Aspiring AIML and Gen AI Engineer

Interested in:
- Artificial Intelligence and Machine Learning
- Python Development
- FastAPI
- Autonomous AI Agents
- LLM Applications
- Generative AI
- AI System Design
