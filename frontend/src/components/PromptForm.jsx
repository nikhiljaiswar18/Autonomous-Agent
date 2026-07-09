import { useState } from "react";

import api from "../services/api";

import WorkflowStatus from "./WorkflowStatus";
import DownloadCard from "./DownloadCard";
import ExecutionSummary from "./ExecutionSummary";
import { toast } from "react-toastify";
export default function PromptForm() {

  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(-1);

  const [filename, setFilename] = useState("");
  const [summary, setSummary] = useState([]);

  const samplePrompts = [
    {
      label: "🏦 Banking AI",
      prompt:
        "Create a comprehensive project proposal for an Enterprise AI Customer Service Automation Platform for a multinational bank. The system should use multiple autonomous AI agents to automate customer support, fraud detection, document verification, and workflow orchestration while integrating with existing banking APIs and maintaining enterprise-grade security and compliance.",
    },
    {
      label: "🏥 Hospital System",
      prompt:
        "Create a comprehensive project proposal for an AI-powered Hospital Management System with patient scheduling, medical records, appointment booking, and intelligent healthcare workflow automation.",
    },
    {
      label: "🏭 Manufacturing AI",
      prompt:
        "Create a comprehensive project proposal for an AI-powered Predictive Maintenance System for a smart manufacturing plant using autonomous AI agents.",
    },
    {
      label: "🎓 Education Platform",
      prompt:
        "Create a comprehensive project proposal for an AI-powered Personalized Learning Platform for universities using autonomous AI agents.",
    },
  ];

  const generateProposal = async () => {

    if (!prompt.trim()) {

        toast.warning("Please enter a project description.");

        return;

    }

    setLoading(true);

    setStep(0);

    setFilename("");

    setSummary([]);

    try {

        const timer = setInterval(() => {

        setStep((prev) => {

            if (prev >= 3) {

            clearInterval(timer);

            return prev;

            }

            return prev + 1;

        });

        }, 1200);

        const response = await api.post("/agent", {
        request: prompt,
        });

        clearInterval(timer);

        setStep(4);

        const file =
        response.data.document_path.split("\\").pop();

        setFilename(file);

        setSummary(response.data.execution_summary);

        toast.success("Proposal generated successfully!");

    } catch (error) {

        console.error(error);

        toast.error("Failed to generate proposal.");

    } finally {

        setLoading(false);

    }

    };

  const downloadFile = () => {

  toast.info("Downloading proposal...");

  window.open(
    `http://127.0.0.1:8000/download/${filename}`,
    "_blank"
  );

};

  return (
    <>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">

        <label className="mb-4 block text-lg font-semibold">
          Describe your project
        </label>

        <textarea
          rows={6}
          maxLength={1000}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Create a proposal for an Enterprise AI Banking Platform..."
          className="w-full rounded-2xl border border-slate-700 bg-slate-950 p-4 text-white placeholder:text-slate-500 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 resize-none"
        />

        <div className="mt-2 flex justify-end">
          <span className="text-sm text-slate-500">
            {prompt.length} / 1000
          </span>
        </div>

        <button
          onClick={generateProposal}
          disabled={loading}
          className="
            mt-6
            w-full
            rounded-2xl
            bg-gradient-to-r
            from-blue-600
            to-blue-500
            py-4
            text-lg
            font-semibold
            text-white
            shadow-lg
            shadow-blue-500/20
            transition-all
            duration-300
            hover:scale-[1.02]
            hover:shadow-blue-500/40
            active:scale-95
            disabled:opacity-60
            disabled:cursor-not-allowed
          "
        >
          {loading ? "🤖 Generating Proposal..." : "🚀 Generate Proposal"}
        </button>

        <div className="my-8 border-t border-white/10"></div>

        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
          Try Sample Prompts
        </h3>

        <div className="flex flex-wrap gap-3">

          {samplePrompts.map((item) => (

            <button
              key={item.label}
              type="button"
              onClick={() => setPrompt(item.prompt)}
              className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300 transition hover:bg-blue-500/20"
            >
              {item.label}
            </button>

          ))}

        </div>

      </div>

      {step >= 0 && (
        <WorkflowStatus currentStep={step} />
      )}

      {summary.length > 0 && (
        <ExecutionSummary summary={summary} />
      )}

      {!loading && filename && (
        <DownloadCard
          filename={filename}
          onDownload={downloadFile}
        />
      )}

    </>
  );
}