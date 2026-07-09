from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.download import router as download_router

from app.api.agent import router as agent_router

app = FastAPI(
    title="Autonomous Enterprise Document Agent",
    version="1.0.0",
    description="An AI Agent capable of planning, executing tasks, and generating professional business documents."
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(agent_router)
app.include_router(download_router)


@app.get("/")
async def home():
    return {
        "message": "Autonomous Enterprise Document Agent is Running 🚀"
    }