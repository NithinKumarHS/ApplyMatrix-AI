import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { supabase } from "../lib/supabaseClient";

const API = import.meta.env.VITE_API_URL;

async function getAuthHeader() {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return { Authorization: `Bearer ${session.access_token}` };
}

const STATUSES = ["saved", "applied", "interview", "offer", "rejected"];

export default function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [profile, setProfile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadJob();
    loadProfile();
  }, [id]);

  async function loadJob() {
    const headers = await getAuthHeader();
    const { data } = await axios.get(`${API}/api/jobs`, { headers });
    const found = data.find((j) => j.id === id);
    if (!found) return navigate("/jobs");
    setJob(found);
    setCoverLetter(found.cover_letter || "");
  }

  async function loadProfile() {
    const headers = await getAuthHeader();
    const { data } = await axios.get(`${API}/api/profile`, { headers });
    setProfile(data);
  }

  async function handleStatusChange(e) {
    const headers = await getAuthHeader();
    const { data } = await axios.put(
      `${API}/api/jobs/${id}`,
      { status: e.target.value },
      { headers },
    );
    setJob(data);
  }

  async function handleGenerate() {
    if (!jobDescription.trim())
      return alert("Please paste the job description first");
    setGenerating(true);
    try {
      const headers = await getAuthHeader();
      const userProfile = profile
        ? `Name: ${profile.name || ""}. Skills: ${profile.skills || ""}. Experience: ${profile.experience || ""}`
        : "";
      const { data } = await axios.post(
        `${API}/api/cover-letter`,
        {
          jobTitle: job.role,
          company: job.company,
          jobDescription,
          userProfile,
        },
        { headers },
      );
      setCoverLetter(data.coverLetter);
    } catch (err) {
      alert("Generation failed. Check your API key and try again.");
    } finally {
      setGenerating(false);
    }
  }

  async function handleSaveCoverLetter() {
    setSaving(true);
    const headers = await getAuthHeader();
    await axios.put(
      `${API}/api/jobs/${id}`,
      { cover_letter: coverLetter },
      { headers },
    );
    setSaving(false);
    alert("Cover letter saved!");
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(coverLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (!job) return <div className="p-8 text-gray-500">Loading...</div>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <button
        onClick={() => navigate("/jobs")}
        className="text-sm text-gray-500 hover:text-gray-800 mb-4"
      >
        ← Back to jobs
      </button>

      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-semibold">{job.role}</h1>
          <p className="text-gray-500 mt-1">{job.company}</p>
          {job.job_url && (
            <a
              href={job.job_url}
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600 text-sm hover:underline mt-1 block"
            >
              View job posting ↗
            </a>
          )}
        </div>
        <select
          value={job.status}
          onChange={handleStatusChange}
          className="border rounded-lg px-3 py-2 text-sm"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left — Job description input */}
        <div className="space-y-4">
          <div className="bg-white border rounded-xl p-4">
            <h2 className="font-medium mb-3">Job Description</h2>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the full job description here..."
              className="w-full border rounded-lg px-3 py-2 text-sm h-64 resize-none"
            />
            <button
              onClick={handleGenerate}
              disabled={generating}
              className="mt-3 w-full bg-indigo-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {generating ? "Generating..." : "✨ Generate Cover Letter"}
            </button>
          </div>

          {job.notes !== undefined && (
            <div className="bg-white border rounded-xl p-4">
              <h2 className="font-medium mb-2">Notes</h2>
              <p className="text-sm text-gray-600">
                {job.notes || "No notes added."}
              </p>
            </div>
          )}
        </div>

        {/* Right — Generated cover letter */}
        <div className="bg-white border rounded-xl p-4">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-medium">Cover Letter</h2>
            {coverLetter && (
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="text-xs border rounded px-3 py-1 hover:bg-gray-50"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
                <button
                  onClick={handleSaveCoverLetter}
                  disabled={saving}
                  className="text-xs bg-indigo-600 text-white rounded px-3 py-1 hover:bg-indigo-700"
                >
                  {saving ? "Saving..." : "Save"}
                </button>
              </div>
            )}
          </div>
          {coverLetter ? (
            <textarea
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm h-80 resize-none"
            />
          ) : (
            <div className="h-80 flex items-center justify-center text-gray-400 text-sm border rounded-lg">
              Paste the job description and click Generate
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
