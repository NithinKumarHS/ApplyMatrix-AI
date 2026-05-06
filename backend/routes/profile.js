const express = require("express");
const router = express.Router();
const { createClient } = require("@supabase/supabase-js");
const authMiddleware = require("../middleware/authMiddleware");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY,
);
router.use(authMiddleware);

router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", req.user.id)
    .single();
  if (error && error.code !== "PGRST116")
    return res.status(500).json({ error: error.message });
  res.json(data || {});
});

router.put("/", async (req, res) => {
  const { name, skills, experience } = req.body;
  const { data, error } = await supabase
    .from("profiles")
    .upsert({
      id: req.user.id,
      name,
      skills,
      experience,
      updated_at: new Date(),
    })
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

module.exports = router;
