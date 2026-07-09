from fastapi import APIRouter

from app.models.execution_summary import ExecutionSummary
from app.models.request import AgentRequest
from app.models.response import AgentResponse
from app.workflows.agent_workflow import AgentWorkflow
from fastapi.responses import FileResponse
import os

router = APIRouter()

workflow = AgentWorkflow()


@router.post("/agent", response_model=AgentResponse)
async def run_agent(request: AgentRequest):

    tasks, document_path = workflow.run(request.request)

    summary = [

        ExecutionSummary(
            id=t.id,
            title=t.title,
            status=t.status.value
        )

        for t in tasks

    ]

    return AgentResponse(

        status="success",

        message="Document generated successfully.",

        execution_summary=summary,

        document_path=document_path

    )
@router.get("/download/{filename}")
async def download_document(filename: str):

    filepath = os.path.join(
        "app",
        "output",
        filename
    )

    if not os.path.exists(filepath):
        return {
            "status": "error",
            "message": "File not found."
        }

    return FileResponse(
        path=filepath,
        filename=filename,
        media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    )