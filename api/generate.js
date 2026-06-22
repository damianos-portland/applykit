// ApplyKit — serverless generator (Vercel Node function)
// ENV needed: ANTHROPIC_API_KEY  ·  LEMONSQUEEZY_API_KEY (for full unlock license check)
const MODEL_PREVIEW = 'claude-haiku-4-5-20251001';
const MODEL_FULL = 'claude-sonnet-4-6';

async function claude(model, system, user, maxTokens) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model, max_tokens: maxTokens, system,
      messages: [{ role: 'user', content: user }],
    }),
  });
  const d = await r.json();
  if (!r.ok) throw new Error(d?.error?.message || 'AI error');
  return d.content?.[0]?.text || '';
}

function parseJSON(t) {
  try { return JSON.parse(t); } catch (_) {}
  const m = t.match(/\{[\s\S]*\}/);
  if (m) { try { return JSON.parse(m[0]); } catch (_) {} }
  throw new Error('Could not parse AI output');
}

async function licenseValid(key) {
  if (!key) return false;
  try {
    const r = await fetch('https://api.lemonsqueezy.com/v1/licenses/validate', {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ license_key: key }),
    });
    const d = await r.json();
    return d.valid === true && (d.license_key?.status === 'active' || d.license_key?.status === 'inactive');
  } catch (_) { return false; }
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const { mode, job = '', cv = '', license = '' } = body;
    if (job.length < 40 || cv.length < 40) return res.status(400).json({ error: 'Please provide both the job posting and your CV.' });
    const ctx = `JOB POSTING:\n${job.slice(0, 6000)}\n\nCANDIDATE CV:\n${cv.slice(0, 6000)}`;

    if (mode === 'preview') {
      const out = await claude(MODEL_PREVIEW,
        'You are an elite career coach. Output ONLY valid JSON, no markdown.',
        `${ctx}\n\nReturn JSON: {"summary":"3-4 punchy sentences on why this candidate fits THIS role, using the job's own language","question":"one likely interview question for this exact role, followed by a 2-3 sentence model answer tailored to the candidate"}`,
        700);
      const j = parseJSON(out);
      return res.status(200).json({ summary: j.summary, question: j.question });
    }

    if (mode === 'full') {
      if (!(await licenseValid(license))) return res.status(402).json({ error: 'Invalid or unrecognized license key. Check your purchase email.' });
      const out = await claude(MODEL_FULL,
        'You are an elite career coach and professional résumé writer. Output ONLY valid JSON, no markdown fences.',
        `${ctx}\n\nReturn JSON with these keys (plain text values, well formatted with line breaks):
{"cv":"a fully rewritten, ATS-optimized résumé tailored to the job — keep the candidate's REAL experience, reorder & rephrase to match the role, inject the job's keywords naturally, clear sections (Summary, Experience, Skills, Education)",
"cover":"a personalized, confident cover letter for this specific company & role",
"interview":"10 likely interview questions for THIS role, each followed by a strong, tailored model answer",
"linkedin":"an optimized LinkedIn headline + a 3-4 sentence 'About' summary"}`,
        4000);
      const j = parseJSON(out);
      return res.status(200).json(j);
    }

    return res.status(400).json({ error: 'Unknown mode' });
  } catch (e) {
    return res.status(500).json({ error: e.message || 'Server error' });
  }
};
