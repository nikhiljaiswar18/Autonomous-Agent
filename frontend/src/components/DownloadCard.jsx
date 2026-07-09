import { FaFileWord, FaDownload } from "react-icons/fa";

export default function DownloadCard({ filename, onDownload }) {
  return (
    <div className="mt-8 rounded-3xl border border-green-500/20 bg-green-500/5 p-6 shadow-xl">

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-xl font-bold text-green-400">
            ✅ Proposal Generated Successfully
          </h2>

          <p className="mt-2 text-slate-300">
            Your proposal is ready for download.
          </p>

          <div className="mt-4 flex items-center gap-3">
            <FaFileWord className="text-3xl text-blue-500" />
            <span className="font-medium">{filename}</span>
          </div>

        </div>

        <button
          onClick={onDownload}
          className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold transition hover:bg-green-500"
        >
          <FaDownload />
          Download
        </button>

      </div>

    </div>
  );
}