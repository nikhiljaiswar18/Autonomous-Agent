import PromptForm from "./PromptForm";

export default function Hero() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-center px-6 py-20">

      <h1 className="text-center text-5xl font-extrabold">
        Autonomous Multi-Agent
      </h1>

      <h2 className="mt-3 text-center text-5xl font-extrabold text-blue-500">
        Proposal Generator
      </h2>

      <p className="mt-8 max-w-3xl text-center text-lg text-slate-400">
        Generate enterprise-grade business proposals using
        Planner, Executor and Reflection AI Agents.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">

        <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            ⚡ FastAPI
        </span>

        <span className="rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm text-green-300">
            🤖 Multi-Agent
        </span>

        <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
            📄 DOCX Export
        </span>

        <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm text-orange-300">
            🧠 Groq LLM
        </span>

        </div>

      <div className="mt-16 w-full">
        <PromptForm />
      </div>

    </section>
  );
}