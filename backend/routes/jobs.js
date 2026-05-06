const express = require("express");
const router = express.Router();
const { createClient } = require("@supabase/supabase-js");
const authMiddleware = require("../middleware/authMiddleware");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY,
);

router.use(authMiddleware);

// GET all jobs for logged in user
router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("user_id", req.user.id)
    .order("created_at", { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// POST create new job
router.post("/", async (req, res) => {
  const {
    company,
    role,
    status,
    job_url,
    notes,
    applied_date,
    follow_up_date,
  } = req.body;
  const { data, error } = await supabase
    .from("jobs")
    .insert({
      company,
      role,
      status,
      job_url,
      notes,
      applied_date,
      follow_up_date,
      user_id: req.user.id,
    })
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

// PUT update a job
router.put("/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("jobs")
    .update(req.body)
    .eq("id", req.params.id)
    .eq("user_id", req.user.id)
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// DELETE a job
router.delete("/:id", async (req, res) => {
  const { error } = await supabase
    .from("jobs")
    .delete()
    .eq("id", req.params.id)
    .eq("user_id", req.user.id);

  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: "Job deleted" });
});

module.exports = router;
