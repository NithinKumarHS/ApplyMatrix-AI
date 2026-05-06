const express = require("express");
const router = express.Router();
const Groq = require("groq-sdk");
const authMiddleware = require("../middleware/authMiddleware");

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

router.use(authMiddleware);

router.post("/", async (req, res) => {
  const { jobTitle, company, jobDescription, userProfile } = req.body;

  if (!jobTitle || !company || !jobDescription) {
    return res
      .status(400)
      .json({ error: "jobTitle, company and jobDescription are required" });
  }

  try {
    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      max_tokens: 1024,
      messages: [
        {
          role: "system",
          content:
            "You are an expert career coach who writes compelling, personalised cover letters.",
        },
        {
          role: "user",
          content: `Write a professional, tailored cover letter for the following:

Job Title: ${jobTitle}
Company: ${company}
Job Description: ${jobDescription}

Applicant Profile:
${userProfile || "No profile provided — write a general strong cover letter."}

Instructions:
- Keep it under 150 words
- Start with a strong opening line, NOT "I am writing to apply..."
- Mention the company name specifically
- Highlight 2-3 relevant skills from the job description
- End with a confident call to action
- Sound human and enthusiastic, not robotic
- Do NOT include placeholder brackets like [Your Name]`,
        },
      ],
    });

    res.json({ coverLetter: completion.choices[0].message.content });
  } catch (err) {
    console.error("Groq API error:", err.message);
    res.status(500).json({ error: "Failed to generate cover letter" });
  }
});

module.exports = router;
