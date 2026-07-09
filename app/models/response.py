from typing import List

from pydantic import BaseModel

from app.models.execution_summary import ExecutionSummary


class AgentResponse(BaseModel):

    status: str

    message: str

    execution_summary: List[ExecutionSummary]

    document_path: str