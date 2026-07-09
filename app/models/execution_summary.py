from pydantic import BaseModel


class ExecutionSummary(BaseModel):
    id: int
    title: str
    status: str