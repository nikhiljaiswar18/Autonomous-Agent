import json

from app.models.task import Task
from app.prompts.planner_prompt import PLANNER_PROMPT
from app.services.llm_service import ask_llm


class PlannerAgent:

    def create_plan(self, request: str):

        prompt = PLANNER_PROMPT.format(
            request=request
        )

        result = ask_llm(prompt)

        try:

            parsed = json.loads(result)

            tasks = [
                Task(
                    id=item["id"],
                    section_order=item["id"],
                    title=item["title"],
                    description=item["description"]
                )
                for item in parsed
            ]

            return tasks

        except Exception as e:

            print(f"Planner JSON Parsing Error: {e}")

            return [

                Task(
                    id=1,
                    section_order=1,
                    title="Understand Request",
                    description="Analyze the user's request and identify the required document."
                ),

                Task(
                    id=2,
                    section_order=2,
                    title="Create Outline",
                    description="Create the document structure and sections."
                ),

                Task(
                    id=3,
                    section_order=3,
                    title="Generate Content",
                    description="Generate the content for every section."
                ),

                Task(
                    id=4,
                    section_order=4,
                    title="Review Document",
                    description="Review the generated content for completeness."
                ),

                Task(
                    id=5,
                    section_order=5,
                    title="Export Document",
                    description="Prepare the final DOCX document."
                )

            ]