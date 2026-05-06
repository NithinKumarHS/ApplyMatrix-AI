import { useState } from "react";
import { useJobs } from "../hooks/useJobs";
import { useNavigate } from "react-router-dom";

const COLUMNS = [
  { key: "saved", label: "Saved", color: "bg-gray-100" },
  { key: "applied", label: "Applied", color: "bg-blue-100" },
  { key: "interview", label: "Interview", color: "bg-yellow-100" },
  { key: "offer", label: "Offer", color: "bg-green-100" },
  { key: "rejected", label: "Rejected", color: "bg-red-100" },
];

export default function JobsPage() {
  const { jobs, loading, createJob, updateJob, deleteJob } = useJobs();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "saved",
    job_url: "",
  });

  async function handleCreate(e) {
    e.preventDefault();
    await createJob(form);
    setForm({ company: "", role: "", status: "saved", job_url: "" });
    setShowForm(false);
  }

  if (loading) return <div className="p-8 text-gray-500">Loading jobs...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">My Applications</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700"
        >
          + Add Job
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <form
            onSubmit={handleCreate}
            className="bg-white rounded-xl p-6 w-full max-w-md space-y-4"
          >
            <h2 className="font-semibold text-lg">Add new application</h2>
            <input
              placeholder="Company"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 text-sm"
              required
            />
            <input
              placeholder="Role / Job title"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 text-sm"
              required
            />
            <input
              placeholder="Job URL (optional)"
              value={form.job_url}
              onChange={(e) => setForm({ ...form, job_url: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            >
              {COLUMNS.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.label}
                </option>
              ))}
            </select>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-indigo-600 text-white rounded-lg py-2 text-sm"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 border rounded-lg py-2 text-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-5 gap-4 overflow-x-auto">
        {COLUMNS.map((col) => (
          <div key={col.key} className="min-w-45">
            <div
              className={`${col.color} rounded-lg px-3 py-2 mb-3 text-sm font-medium flex justify-between`}
            >
              <span>{col.label}</span>
              <span className="text-gray-500">
                {jobs.filter((j) => j.status === col.key).length}
              </span>
            </div>
            <div className="space-y-2">
              {jobs
                .filter((j) => j.status === col.key)
                .map((job) => (
                  <div
                    key={job.id}
                    className="bg-white border rounded-lg p-3 text-sm cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => navigate(`/jobs/${job.id}`)}
                  >
                    <p className="font-medium">{job.company}</p>
                    <p className="text-gray-500 text-xs mt-1">{job.role}</p>
                    <select
                      value={job.status}
                      onChange={(e) =>
                        updateJob(job.id, { status: e.target.value })
                      }
                      onClick={(e) => e.stopPropagation()}
                      className="mt-2 w-full text-xs border rounded px-1 py-1"
                    >
                      {COLUMNS.map((c) => (
                        <option key={c.key} value={c.key}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => deleteJob(job.id)}
                      className="mt-2 w-full text-xs text-red-400 hover:text-red-600 text-left"
                    >
                      Delete
                    </button>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
