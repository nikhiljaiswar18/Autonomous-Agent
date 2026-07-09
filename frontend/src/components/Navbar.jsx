export default function Navbar() {
  return (
    <nav className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        <h1 className="text-2xl font-bold text-blue-500">
          Autonomous AI
        </h1>

        <span className="text-sm text-slate-400">
          Multi-Agent Proposal Generator
        </span>
      </div>
    </nav>
  );
}