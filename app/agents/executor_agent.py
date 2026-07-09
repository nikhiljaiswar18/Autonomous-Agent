from app.models.task import Task, TaskStatus
from app.prompts.executor_prompt import EXECUTOR_PROMPT
from app.services.llm_service import ask_llm


class ExecutorAgent:

    def execute_task(self, task: Task, request: str) -> Task:

        task.status = TaskStatus.RUNNING

        prompt = EXECUTOR_PROMPT.format(
            title=task.title,
            description=task.description,
            request=request
        )

        result = ask_llm(prompt)

        task.output = result

        task.status = TaskStatus.COMPLETED

        return task