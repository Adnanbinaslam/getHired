import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");
import { Groq } from "groq-sdk/client.js";

export const optimizeResume = async (req, res) => {
  try {
    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });

    let resumeText = "";

    // Extract PDF text
    if (req.file) {
      if (req.file.mimetype !== "application/pdf") {
        return res.status(400).json({
          message: "Only PDF files are allowed",
        });
      }

      const pdfData = await pdfParse(req.file.buffer);
      resumeText = pdfData.text?.trim();

      if (!resumeText) {
        return res.status(400).json({
          message: "Could not extract text from PDF. PDF may be image-based or corrupted.",
        });
      }
    } else {
      resumeText = req.body.resumeText?.trim();
    }

    const jobDescription = req.body.jobDescription?.trim();

    if (!resumeText || !jobDescription) {
      return res.status(400).json({
        message: "Resume and Job Description are required",
      });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.2,
      max_tokens: 6000,
      messages: [
        {
          role: "system",
          content: `You are an expert ATS resume writer and LaTeX developer.

Your task:
- Tailor the resume to match the JD as closely as possible
- Naturally incorporate JD keywords and required skills throughout (summary, skills, project bullets)
- If a skill in the JD is not in the resume, ADD it to the Technical Skills section
- Rewrite project bullet points to reflect JD language and priorities
- Do NOT remove any existing projects or certifications
- Keep it strictly ONE page
- Do NOT add fake metrics — keep bullets honest but impactful

LaTeX Formatting Rules:
- Use \\usepackage[T1]{fontenc} and \\usepackage{helvet} with \\renewcommand{\\familydefault}{\\sfdefault} for ATS-friendly sans-serif font
- Use horizontal line separators (\\noindent\\rule{\\linewidth}{0.4pt}) between every section
- Margins: 0.5in all sides using \\usepackage[margin=0.5in]{geometry}
- Font size: 10pt for body, 11pt for section headings, 14pt bold for name
- No tables, no columns, no text boxes — pure single-column linear layout
- No icons, no colors, no graphics
- Section order: Header → Summary → Education → Technical Skills → Experience → Projects → Certifications

Output only the complete LaTeX code. No explanation, no markdown backticks, no preamble text.`,
        },
        {
          role: "user",
          content: `Here is my resume:\n\n${resumeText}\n\nHere is the Job Description:\n\n${jobDescription}`,
        },
      ],
    });

    const latex = completion.choices?.[0]?.message?.content?.trim();

    if (!latex) {
      return res.status(500).json({
        message: "Model returned empty response",
      });
    }

    return res.status(200).json({
      success: true,
      latex,
    });

  } catch (error) {
    console.error("Resume Optimization Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};