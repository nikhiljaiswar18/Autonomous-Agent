import {
  FaCheckCircle,
  FaClock,
  FaSpinner,
} from "react-icons/fa";

export default function WorkflowStatus({ currentStep }) {
  const steps = [
    "Planner Agent",
    "Executor Agent",
    "Reflection Agent",
    "Document Generator",
  ];

  return (
    <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl">

      <h2 className="mb-6 text-xl font-bold">
        Workflow Status
      </h2>

      <div className="space-y-4">

        {steps.map((step, index) => {

          let icon;
          let color = "text-slate-400";

          if (index < currentStep) {
            icon = <FaCheckCircle />;
            color = "text-green-400";
          }

          else if (index === currentStep) {
            icon = <FaSpinner className="animate-spin" />;
            color = "text-blue-400";
          }

          else {
            icon = <FaClock />;
          }

          return (
            <div
              key={step}
              className="flex items-center justify-between rounded-xl border border-white/5 bg-slate-900 px-5 py-4"
            >

              <span className="font-medium">
                {step}
              </span>

              <span className={`text-xl ${color}`}>
                {icon}
              </span>

            </div>
          );
        })}

      </div>

    </div>
  );
}