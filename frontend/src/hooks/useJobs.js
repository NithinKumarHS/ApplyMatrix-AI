import { useState, useEffect } from "react";
import axios from "axios";
import { supabase } from "../lib/supabaseClient";

const API = import.meta.env.VITE_API_URL;

async function getAuthHeader() {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return { Authorization: `Bearer ${session.access_token}` };
}

export function useJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchJobs() {
      try {
        const headers = await getAuthHeader();
        const { data } = await axios.get(`${API}/api/jobs`, { headers });
        setJobs(data);
      } catch (err) {
        console.error("Failed to fetch jobs:", err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, []);

  async function createJob(jobData) {
    const headers = await getAuthHeader();
    const { data } = await axios.post(`${API}/api/jobs`, jobData, { headers });
    setJobs((prev) => [data, ...prev]);
    return data;
  }

  async function updateJob(id, updates) {
    const headers = await getAuthHeader();
    const { data } = await axios.put(`${API}/api/jobs/${id}`, updates, {
      headers,
    });
    setJobs((prev) => prev.map((j) => (j.id === id ? data : j)));
    return data;
  }

  async function deleteJob(id) {
    const headers = await getAuthHeader();
    await axios.delete(`${API}/api/jobs/${id}`, { headers });
    setJobs((prev) => prev.filter((j) => j.id !== id));
  }

  return { jobs, loading, createJob, updateJob, deleteJob };
}
