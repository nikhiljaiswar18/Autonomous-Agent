from enum import Enum
from typing import Optional

from pydantic import BaseModel, Field


class TaskStatus(str, Enum):
    PENDING = "pending"
    RUNNING = "running"
    COMPLETED = "completed"
    FAILED = "failed"


class Task(BaseModel):
    id: int = Field(..., description="Task ID")
    section_order: int = Field(..., description="Section Order")
    title: str = Field(..., description="Task Title")
    description: str = Field(..., description="Task Description")
    status: TaskStatus = TaskStatus.PENDING
    output: Optional[str] = None