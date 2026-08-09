/**
 * EngiHub backend — server.js
 * ---------------------------------------------------------------
 * A small Express server that answers first-year engineering
 * doubts using the Gemini API, but ONLY within the 7-subject
 * syllabus EngiHub covers. Anything outside that scope gets a
 * fixed rejection message instead of a model-generated answer.
 * ---------------------------------------------------------------
 */

import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

// Recreate __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files from the project directory
app.use(express.static(__dirname));

const PORT = process.env.PORT || 5000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-1.5-flash";

if (!GEMINI_API_KEY) {
  console.warn(
    "[EngiHub backend] WARNING: GEMINI_API_KEY is not set. Requests to /api/ask-voice will fail until you add it to .env."
  );
}

const genAI = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null;

/* ============================================================
   SYLLABUS DEFINITION
   Keep this in sync with the SUBJECTS array in EngiHub.jsx
   ============================================================ */
const SYLLABUS_SUBJECTS = [
  {
    name: "Matrix Algebra and Calculus",
    keywords: [
      "matrix", "matrices", "rank", "echelon", "gauss-jordan", "eigenvalue", "eigenvector",
      "cayley-hamilton", "mean value theorem", "rolle", "lagrange", "cauchy", "taylor series",
      "maclaurin", "jacobian", "partial derivative", "maxima", "minima", "multiple integral",
      "double integral", "triple integral", "vector calculus", "gradient", "divergence", "curl",
      "green's theorem", "stokes", "gauss divergence",
    ],
  },
  {
    name: "Applied Physics",
    keywords: [
      "physics", "wave", "oscillation", "interference", "diffraction", "laser", "optical fiber",
      "quantum", "schrodinger", "photoelectric", "semiconductor", "hall effect", "superconductor",
      "electromagnetic", "shm", "resonance",
    ],
  },
  {
    name: "Applied Chemistry",
    keywords: [
      "chemistry", "electrochemistry", "corrosion", "polymer", "water treatment", "hardness of water",
      "spectroscopy", "fuel", "battery", "nanomaterial", "titration", "ph", "reaction",
    ],
  },
  {
    name: "Biology for Engineers",
    keywords: [
      "biology", "cell", "dna", "rna", "protein", "enzyme", "genetics", "biosensor", "ecosystem",
      "biomimicry", "microorganism", "biotechnology",
    ],
  },
  {
    name: "Python Programming",
    keywords: [
      "python", "list", "tuple", "dictionary", "function", "loop", "recursion", "oop", "class",
      "numpy", "pandas", "exception handling", "file handling", "lambda",
    ],
  },
  {
    name: "Engineering Statistics",
    keywords: [
      "statistics", "probability", "mean", "median", "mode", "variance", "standard deviation",
      "distribution", "bayes", "regression", "correlation", "hypothesis test", "random variable",
    ],
  },
  {
    name: "Data Structures & Algorithms",
    keywords: [
      "data structure", "algorithm", "array", "linked list", "stack", "queue", "tree", "graph",
      "sorting", "bubble sort", "selection sort", "insertion sort", "searching", "binary search",
      "big o", "time complexity", "recursion", "hashing",
    ],
  },
];

const OUT_OF_SYLLABUS_REPLY =
  "This question is out of your 1st-year engineering syllabus. I can only answer doubts related to Matrix Algebra, Applied Physics, Chemistry, Biology, Python, Statistics, or DSA.";

const SUBJECT_LIST_STR = SYLLABUS_SUBJECTS.map((s) => s.name).join(", ");

function buildSystemPrompt() {
  return `You are EngiVoice, the voice-doubt assistant inside EngiHub, a study app for FIRST-YEAR engineering students.

You may ONLY answer questions that fall within these 7 subjects:
${SYLLABUS_SUBJECTS.map((s, i) => `${i + 1}. ${s.name}`).join("\n")}

Rules:
- If the question is about any of the 7 subjects above (at a first-year engineering level), answer it clearly and concisely (3-6 sentences, spoken-aloud friendly, no markdown, no LaTeX symbols that don't read well aloud).
- If the question is NOT about one of these 7 subjects (e.g. general knowledge, other engineering years/branches, current events, personal advice, coding languages other than Python, etc.), you MUST NOT answer it. Instead mark it out of syllabus.
- Never guess a subject if the question doesn't clearly belong to one of the 7 — mark it out of syllabus instead.

Respond with ONLY a raw JSON object (no markdown fences, no extra text) in exactly this shape:
{"inSyllabus": true|false, "subject": "<one of the 7 subject names, or null>", "answer": "<your spoken-friendly answer, or null if out of syllabus>"}`;
}

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/api/ask-voice", async (req, res) => {
  const question = (req.body && req.body.question ? String(req.body.question) : "").trim();

  if (!question) {
    return res.status(400).json({ error: "Missing 'question' in request body." });
  }

  if (!genAI) {
    return res.status(500).json({
      error: "Server misconfigured: GEMINI_API_KEY is not set.",
      answer: OUT_OF_SYLLABUS_REPLY,
      inSyllabus: false,
    });
  }

  try {
    const model = genAI.getGenerativeModel({
      model: GEMINI_MODEL,
      systemInstruction: buildSystemPrompt(),
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 400,
        responseMimeType: "application/json",
      },
    });

    const result = await model.generateContent(question);
    const rawText = result.response.text();

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (parseErr) {
      console.error("[EngiHub backend] Failed to parse Gemini JSON response:", rawText);
      return res.json({ inSyllabus: false, subject: null, answer: OUT_OF_SYLLABUS_REPLY });
    }

    if (!parsed.inSyllabus || !parsed.answer) {
      return res.json({ inSyllabus: false, subject: null, answer: OUT_OF_SYLLABUS_REPLY });
    }

    const validSubject = SYLLABUS_SUBJECTS.some((s) => s.name === parsed.subject);
    if (!validSubject) {
      return res.json({ inSyllabus: false, subject: null, answer: OUT_OF_SYLLABUS_REPLY });
    }

    return res.json({
      inSyllabus: true,
      subject: parsed.subject,
      answer: parsed.answer,
    });
  } catch (err) {
    console.error("[EngiHub backend] Gemini request failed:", err);
    return res.status(502).json({
      error: "Failed to reach Gemini.",
      answer: "I ran into a problem reaching the answer engine. Please try again in a moment.",
      inSyllabus: false,
    });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", subjects: SUBJECT_LIST_STR, model: GEMINI_MODEL });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`EngiHub backend listening on port ${PORT}`);
  console.log(`Bounded to: ${SUBJECT_LIST_STR}`);
});
