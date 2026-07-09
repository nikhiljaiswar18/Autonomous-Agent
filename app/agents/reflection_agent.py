from app.models.task import Task
from app.prompts.reflection_prompt import REFLECTION_PROMPT
from app.services.llm_service import ask_llm


class ReflectionAgent:

    def is_quality_good(self, task: Task) -> bool:

        prompt = REFLECTION_PROMPT.format(
            title=task.title,
            description=task.description,
            content=task.output
        )

        result = ask_llm(prompt)

        return "GOOD" in result.upper()