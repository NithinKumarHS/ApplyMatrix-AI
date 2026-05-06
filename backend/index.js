const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://apply-matrix-ai.vercel.app/", // your exact Vercel URL
    ],
    credentials: true,
  }),
);
app.use(express.json());

app.use("/api/jobs", require("./routes/jobs"));
app.use("/api/profile", require("./routes/profile"));
app.use("/api/cover-letter", require("./routes/coverLetter"));

app.get("/", (req, res) => res.json({ message: "Job Tracker API running" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
