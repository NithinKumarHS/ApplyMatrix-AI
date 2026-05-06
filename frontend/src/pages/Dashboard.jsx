import { useJobs } from "../hooks/useJobs";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useNavigate } from "react-router-dom";

const STATUS_COLORS = {
  saved: "#94a3b8",
  applied: "#60a5fa",
  interview: "#fbbf24",
  offer: "#34d399",
  rejected: "#f87171",
};

export default function Dashboard() {
  const { jobs, loading } = useJobs();
  const navigate = useNavigate();

  if (loading) return <div className="p-8 text-gray-500">Loading...</div>;

  const total = jobs.length;
  const applied = jobs.filter((j) => j.status !== "saved").length;
  const interviews = jobs.filter((j) => j.status === "interview").length;
  const offers = jobs.filter((j) => j.status === "offer").length;
  const responseRate =
    applied > 0 ? Math.round((interviews / applied) * 100) : 0;

  const chartData = Object.keys(STATUS_COLORS).map((status) => ({
    name: status.charAt(0).toUpperCase() + status.slice(1),
    count: jobs.filter((j) => j.status === status).length,
    color: STATUS_COLORS[status],
  }));

  const recentJobs = [...jobs].slice(0, 5);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total tracked", value: total, color: "text-gray-800" },
          { label: "Applied", value: applied, color: "text-blue-600" },
          { label: "Interviews", value: interviews, color: "text-yellow-600" },
          { label: "Offers", value: offers, color: "text-green-600" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white border rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
            <p className={`text-3xl font-semibold ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Bar chart */}
        <div className="bg-white border rounded-xl p-4">
          <h2 className="font-medium mb-4 text-sm">Applications by status</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData} barSize={32}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Response rate card */}
        <div className="bg-white border rounded-xl p-4 flex flex-col justify-between">
          <h2 className="font-medium text-sm mb-4">
            Interview conversion rate
          </h2>
          <div className="text-center">
            <p className="text-6xl font-semibold text-indigo-600">
              {responseRate}%
            </p>
            <p className="text-sm text-gray-500 mt-2">
              of applications led to interviews
            </p>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2 mt-4">
            <div
              className="bg-indigo-500 h-2 rounded-full transition-all"
              style={{ width: `${responseRate}%` }}
            />
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-white border rounded-xl p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-medium text-sm">Recent applications</h2>
          <button
            onClick={() => navigate("/jobs")}
            className="text-xs text-indigo-600 hover:underline"
          >
            View all →
          </button>
        </div>
        {recentJobs.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">
            No jobs tracked yet
          </p>
        ) : (
          <div className="space-y-2">
            {recentJobs.map((job) => (
              <div
                key={job.id}
                onClick={() => navigate(`/jobs/${job.id}`)}
                className="flex justify-between items-center py-2 border-b last:border-0 cursor-pointer hover:bg-gray-50 px-2 rounded"
              >
                <div>
                  <p className="text-sm font-medium">{job.company}</p>
                  <p className="text-xs text-gray-500">{job.role}</p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium`}
                  style={{
                    background: STATUS_COLORS[job.status] + "30",
                    color: STATUS_COLORS[job.status],
                  }}
                >
                  {job.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
