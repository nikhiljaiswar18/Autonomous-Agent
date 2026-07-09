import { FaCheckCircle } from "react-icons/fa";

export default function ExecutionSummary({ summary }) {
  if (!summary || summary.length === 0) return null;

  return (
    <div className="mt-8 rounded-3xl border border-blue-500/20 bg-blue-500/5 p-6 shadow-xl">

      <h2 className="mb-6 text-xl font-bold text-blue-400">
        Execution Summary
      </h2>

      <div className="space-y-3">

        {summary.map((item) => (

          <div
            key={item.id}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900 px-5 py-4"
          >

            <span>{item.title}</span>

            <FaCheckCircle className="text-green-400" />

          </div>

        ))}

      </div>

    </div>
  );
}