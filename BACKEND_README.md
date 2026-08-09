# EngiHub Backend Setup

This is the Express server that powers **EngiVoice**'s open-ended doubt answering.
It uses the Gemini API but is strictly bounded to EngiHub's 7-subject, 1st-year
engineering syllabus — anything else gets the fixed rejection message.

## 1. Install

```bash
mkdir engihub-backend && cd engihub-backend
# copy server.js, .env.example into this folder
mv backend-package.json package.json
npm install
```

## 2. Configure

```bash
cp .env.example .env
```

Edit `.env` and set `GEMINI_API_KEY` (get one free at https://aistudio.google.com/apikey).

## 3. Run

```bash
node server.js
# EngiHub backend listening on http://localhost:5000
```

## 4. Wire up the frontend

The `EngiVoice` component in `EngiHub.jsx` already POSTs to:

```
http://localhost:5000/api/ask-voice
```

with body `{ "question": "<transcribed speech>" }` and expects:

```json
{ "inSyllabus": true, "subject": "Python Programming", "answer": "..." }
```

or, if out of syllabus:

```json
{ "inSyllabus": false, "subject": null, "answer": "This question is out of your 1st-year engineering syllabus. I can only answer doubts related to Matrix Algebra, Applied Physics, Chemistry, Biology, Python, Statistics, or DSA." }
```

No further frontend changes are needed as long as the backend runs on port 5000.
If you deploy the backend elsewhere, update `VOICE_BACKEND_URL` near the top of
the `EngiVoice` section in `EngiHub.jsx`.

## Notes

- CORS is enabled for all origins for local dev — lock this down (`cors({ origin: "..." })`)
  before deploying publicly.
- The server fails *closed*: if Gemini errors, returns malformed JSON, or names a
  subject outside the syllabus list, the user gets the out-of-syllabus message
  rather than an unbounded answer.
- `GET /api/health` is a simple liveness check.
