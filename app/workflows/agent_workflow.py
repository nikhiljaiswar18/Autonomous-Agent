from app.agents.executor_agent import ExecutorAgent
from app.agents.planner_agent import PlannerAgent

from app.services.document_service import DocumentService
from app.agents.reflection_agent import ReflectionAgent
from app.utils.logger import logger


class AgentWorkflow:

    def __init__(self):

        self.planner = PlannerAgent()

        self.executor = ExecutorAgent()

        self.document_service = DocumentService()
        self.reflector = ReflectionAgent()

    def run(self, request: str):

        logger.info("Planner started")

        tasks = self.planner.create_plan(request)

        logger.info(f"{len(tasks)} tasks created")

        for task in tasks:

            logger.info(f"Executing Task {task.id}: {task.title}")

            self.executor.execute_task(task, request)

            logger.info(f"Task {task.id} completed")

            if not self.reflector.is_quality_good(task):

                logger.warning(
                    f"Task {task.id} failed quality check. Retrying..."
                )

                self.executor.execute_task(task, request)

                logger.info(
                    f"Task {task.id} regenerated"
                )

        logger.info("Generating Word document")

        document_path = self.document_service.generate_document(
            request,
            tasks
        )

        logger.info(
            f"Document saved at {document_path}"
        )

        logger.info("Workflow completed")

        return tasks, document_path