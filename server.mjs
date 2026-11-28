// Wazzefny Now - zero-dependency Node 22 server (node:sqlite). Run: node server.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DATA = process.env.DATA_DIR || path.join(ROOT, 'data');
fs.mkdirSync(path.join(DATA, 'cv'), { recursive: true });
const PORT = Number(process.env.PORT || 8080);
const db = new DatabaseSync(path.join(DATA, 'app.db'));
db.exec(`
PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, email TEXT UNIQUE, pass TEXT, role TEXT, name TEXT, created TEXT, profile TEXT DEFAULT '{}');
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, user_id INTEGER, exp INTEGER);
CREATE TABLE IF NOT EXISTS jobs(id INTEGER PRIMARY KEY, owner_id INTEGER, source TEXT DEFAULT 'internal', source_url TEXT, external_id TEXT, title TEXT, company_name TEXT, description TEXT, requirements TEXT, qualification TEXT, experience TEXT, skills TEXT, salary_min INTEGER, salary_max INTEGER, governorate TEXT, city TEXT, remote INTEGER DEFAULT 0, job_type TEXT, openings INTEGER DEFAULT 1, posted_at TEXT, deadline TEXT, status TEXT DEFAULT 'active', flags TEXT DEFAULT '', checked_at TEXT, UNIQUE(source, external_id));
CREATE TABLE IF NOT EXISTS applications(id INTEGER PRIMARY KEY, job_id INTEGER, user_id INTEGER, cover TEXT, status TEXT, created TEXT, updated TEXT, UNIQUE(job_id, user_id));
CREATE TABLE IF NOT EXISTS saved(user_id INTEGER, job_id INTEGER, PRIMARY KEY(user_id, job_id));
CREATE TABLE IF NOT EXISTS reports(id INTEGER PRIMARY KEY, job_id INTEGER, user_id INTEGER, reason TEXT, created TEXT, resolved INTEGER DEFAULT 0);
`);
db.exec(`CREATE TABLE IF NOT EXISTS notifications(id INTEGER PRIMARY KEY, user_id INTEGER, kind TEXT, title TEXT, link TEXT, read INTEGER DEFAULT 0, created TEXT, dedupe TEXT, UNIQUE(user_id, dedupe));
CREATE TABLE IF NOT EXISTS logs(id INTEGER PRIMARY KEY, kind TEXT, detail TEXT, ts TEXT);`);
try { db.exec('ALTER TABLE users ADD COLUMN disabled INTEGER DEFAULT 0'); } catch {}
try { db.exec('ALTER TABLE applications ADD COLUMN interview_at TEXT'); } catch {}
db.exec(`CREATE TABLE IF NOT EXISTS messages(id INTEGER PRIMARY KEY, from_id INTEGER, to_id INTEGER, body TEXT, cv INTEGER DEFAULT 0, created TEXT, read INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS test_results(id INTEGER PRIMARY KEY, user_id INTEGER, test TEXT, score INTEGER, total INTEGER, created TEXT);`);
const PLANS = { free: 5, pro: 30, enterprise: 200 };
const notify = (uid, kind, title, link, dedupe) => { try { db.prepare('INSERT OR IGNORE INTO notifications(user_id,kind,title,link,created,dedupe) VALUES(?,?,?,?,?,?)').run(uid, kind, title, link || '', new Date().toISOString(), dedupe || `${kind}:${Math.random()}`); } catch {} };
const logEvent = (kind, detail) => db.prepare('INSERT INTO logs(kind,detail,ts) VALUES(?,?,?)').run(kind, JSON.stringify(detail).slice(0, 2000), new Date().toISOString());
const now = () => new Date().toISOString();
const STATUSES = ['applied', 'review', 'viewed', 'interview', 'accepted', 'rejected'];

// ---- helpers
const json = (res, code, obj, headers = {}) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers }); res.end(JSON.stringify(obj)); };
const fail = (res, code, msg) => json(res, code, { error: msg });
const body = (req, limit = 1e6) => new Promise((ok, no) => { const c = []; let n = 0; req.on('data', d => { n += d.length; if (n > limit) { no(new Error('too large')); req.destroy(); } else c.push(d); }); req.on('end', () => ok(Buffer.concat(c))); req.on('error', no); });
const hash = (pw, salt = crypto.randomBytes(16).toString('hex')) => `${salt}:${crypto.scryptSync(pw, salt, 64).toString('hex')}`;
const verify = (pw, h) => { const [s, k] = (h || '').split(':'); if (!s) return false; const a = Buffer.from(crypto.scryptSync(pw, s, 64).toString('hex')), b = Buffer.from(k); return a.length === b.length && crypto.timingSafeEqual(a, b); };
const cookie = req => Object.fromEntries((req.headers.cookie || '').split(';').map(s => s.trim().split('=')).filter(a => a[0]).map(([k, ...v]) => [k, v.join('=')]));
const userOf = req => { const t = cookie(req).sid; if (!t) return null; const s = db.prepare('SELECT * FROM sessions WHERE token=? AND exp>?').get(t, Date.now()); return s ? db.prepare('SELECT * FROM users WHERE id=?').get(s.user_id) : null; };
const pub = u => u && { id: u.id, email: u.email, role: u.role, name: u.name, profile: JSON.parse(u.profile || '{}') };
const clip = (s, n = 4000) => String(s ?? '').slice(0, n);
const num = v => { const n = parseInt(v, 10); return Number.isFinite(n) && n >= 0 ? n : null; };
const attempts = new Map();
const limited = (key, max = 10, win = 600000) => { const t = Date.now(); const a = (attempts.get(key) || []).filter(x => t - x < win); a.push(t); attempts.set(key, a); return a.length > max; };

// ---- scam heuristics (flags only; admin reviews)
const SCAM = [
  [/(registration|training|application|processing|security|uniform)\s+fee|pay\s+(a\s+)?(fee|deposit)|send\s+money|رسوم\s*(تسجيل|تدريب|تقديم|اشتراك)|ادفع|تحويل\s*(مبلغ|فلوس)|فودافون\s*كاش|انستاباي/i, 'money_request'],
  [/whatsapp\s*only|telegram|واتس\s*فقط|تواصل\s*(عبر|على)\s*(الواتس|واتساب|تليجرام)/i, 'chat_only_contact'],
  [/no experience.{0,40}(\$|usd)|earn\s+\$?\d{3,}\s*(per|\/)\s*(day|hour|week)|اربح\s*\d+|ربح\s*مضمون|دخل\s*مضمون/i, 'too_good'],
  [/bitcoin|crypto\s*wallet|gift cards?|wire transfer/i, 'odd_payment'],
];
const scamFlags = (...parts) => { const t = parts.join(' '); return SCAM.filter(([r]) => r.test(t)).map(([, f]) => f); };

// ---- matching
const toks = s => String(s || '').toLowerCase().split(/[,،;\n/|]+/).map(x => x.trim()).filter(Boolean);
function match(job, p) {
  const need = toks(job.skills); const have = toks(p.skills);
  const text = `${job.title} ${job.description} ${job.requirements}`.toLowerCase();
  const haveSet = have.filter(h => need.some(n => n.includes(h) || h.includes(n)) || text.includes(h));
  const missing = need.filter(n => !have.some(h => n.includes(h) || h.includes(n)));
  let score = 0;
  if (need.length) score += 45 * (need.length - missing.length) / need.length; else score += have.length ? 20 * Math.min(1, haveSet.length / 2) : 10;
  const wanted = toks(p.desired_job);
  if (wanted.some(w => job.title.toLowerCase().includes(w))) score += 30; else if (wanted.some(w => text.includes(w))) score += 14;
  const areas = [p.governorate, ...toks(p.areas)].filter(Boolean);
  if (job.remote && (p.work_type || '').includes('remote')) score += 15;
  else if (areas.some(a => a === job.governorate || a === job.city)) score += 15;
  else if (job.remote) score += 6;
  if (!p.work_type || p.work_type === job.job_type) score += 5;
  if (p.expected_salary && job.salary_max && job.salary_max >= Number(p.expected_salary)) score += 5;
  return { score: Math.max(0, Math.min(99, Math.round(score))), matched: haveSet, missing };
}
const jobOut = (j, p) => { const o = { ...j, remote: !!j.remote, flags: j.flags ? j.flags.split(',') : [] }; if (p) Object.assign(o, { match: match(j, p) }); return o; };

function notifyMatches(jobId) {
  const j = db.prepare("SELECT * FROM jobs WHERE id=? AND status='active'").get(jobId); if (!j) return;
  for (const u of db.prepare("SELECT id, profile FROM users WHERE role='seeker' AND disabled=0").all()) {
    const p = JSON.parse(u.profile || '{}'); if (p.notify_kinds === 'off' || !p.desired_job) continue;
    if (match(j, p).score >= 70) notify(u.id, 'match', `${j.title} - ${j.company_name}`, `job-${j.id}`, `match:${j.id}`);
  }
}
// ---- external sources (legal public APIs). Add a source = add an entry here.
const strip = h => String(h || '').replace(/<[^>]*>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
const SOURCES = {
  remotive: { name: 'Remotive', url: 'https://remotive.com/api/remote-jobs?limit=100', parse: d => (d.jobs || []).map(j => ({ external_id: String(j.id), source_url: j.url, title: j.title, company_name: j.company_name, description: strip(j.description).slice(0, 5000), skills: (j.tags || []).join(','), remote: 1, job_type: /part/i.test(j.job_type) ? 'part' : 'full', posted_at: j.publication_date, city: j.candidate_required_location || 'Worldwide' })) },
  arbeitnow: { name: 'Arbeitnow', url: 'https://www.arbeitnow.com/api/job-board-api', parse: d => (d.data || []).map(j => ({ external_id: j.slug, source_url: j.url, title: j.title, company_name: j.company_name, description: strip(j.description).slice(0, 5000), skills: (j.tags || []).join(','), remote: j.remote ? 1 : 0, job_type: (j.job_types || []).join(',') || 'full', posted_at: j.created_at ? new Date(j.created_at * 1000).toISOString() : now(), city: j.location })) },
};
async function runHunter(only) {
  const log = [];
  for (const [key, s] of Object.entries(SOURCES)) {
    if (only && only !== key) continue;
    try {
      const r = await fetch(s.url, { headers: { 'User-Agent': 'WazzefnyNow/0.1 (job aggregator)' }, signal: AbortSignal.timeout(20000) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const items = s.parse(await r.json());
      let added = 0, dup = 0;
      const ins = db.prepare(`INSERT INTO jobs(source,source_url,external_id,title,company_name,description,requirements,skills,remote,job_type,posted_at,city,flags,status,checked_at,qualification,experience,governorate) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(source,external_id) DO UPDATE SET checked_at=excluded.checked_at, status=CASE WHEN jobs.status='closed' THEN 'active' ELSE jobs.status END`);
      const seen = db.prepare(`SELECT 1 FROM jobs WHERE lower(title)=lower(?) AND lower(company_name)=lower(?) AND source<>?`);
      for (const j of items) {
        if (!j.source_url || !/^https:\/\//.test(j.source_url)) continue;
        if (seen.get(j.title, j.company_name, key)) { dup++; continue; }
        const flags = scamFlags(j.title, j.description);
        const before = db.prepare('SELECT 1 FROM jobs WHERE source=? AND external_id=?').get(key, j.external_id);
        ins.run(key, j.source_url, j.external_id, clip(j.title, 200), clip(j.company_name, 200), j.description, '', clip(j.skills, 500), j.remote, clip(j.job_type, 40), j.posted_at || now(), clip(j.city, 120), flags.join(','), flags.length ? 'pending' : 'active', now(), '', '', '');
        if (!before) added++;
      }
      // jobs from this source not seen in this run and older than 3 days are marked closed
      const closed = db.prepare(`UPDATE jobs SET status='closed' WHERE source=? AND status='active' AND checked_at<?`).run(key, new Date(Date.now() - 3 * 864e5).toISOString()).changes;
      log.push({ source: key, fetched: items.length, added, duplicates_skipped: dup, closed });
    } catch (e) { log.push({ source: key, error: String(e.message || e) }); }
  }
  return log;
}

// ---- AI career assistant. With LLM_API_KEY set it uses an OpenAI-compatible API to phrase answers; otherwise a rule-based Arabic parser. Job results always come from the database.
const GOVS = ['القاهرة','الجيزة','الإسكندرية','القليوبية','الشرقية','الدقهلية','الغربية','المنوفية','البحيرة','كفر الشيخ','دمياط','بورسعيد','الإسماعيلية','السويس','شمال سيناء','جنوب سيناء','الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','مطروح'];
const norm = x => String(x || '').replace(/[ًٌٍَُِّْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase();
const STOP = new Set(['ابحث', 'لي', 'عن', 'وظيفه', 'وظايف', 'وظائف', 'شغل', 'عايز', 'عاوز', 'اريد', 'ابغي', 'في', 'من', 'براتب', 'يبدا', 'جنيه', 'بدون', 'خبره', 'مناسبه', 'ل', 'المنزل', 'البيت', 'بعد', 'عن', 'رشح', 'شركات', 'توظف', 'حديثي', 'التخرج', 'خريج', 'ساعدني', 'ممكن', 'لو', 'سمحت', 'اي', 'فيه', 'job', 'jobs', 'find', 'me', 'a', 'for', 'in', 'work', 'from', 'home', 'remote', 'with', 'salary', 'starting', 'egp', 'no', 'experience']);

// ---- optional real LLM (OpenAI-compatible). Without LLM_API_KEY every feature below falls back to rules.
async function llm(system, user, max = 400) {
  if (!process.env.LLM_API_KEY) return null;
  try {
    const r = await fetch((process.env.LLM_BASE_URL || 'https://api.openai.com/v1') + '/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + process.env.LLM_API_KEY }, signal: AbortSignal.timeout(20000), body: JSON.stringify({ model: process.env.LLM_MODEL || 'gpt-4o-mini', max_tokens: max, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] }) });
    const d = await r.json(); return d.choices?.[0]?.message?.content || null;
  } catch { return null; }
}
const FLAG_AR = { money_request: 'يطلب دفع رسوم أو تحويل مبلغ', chat_only_contact: 'يطلب التواصل عبر واتساب أو تليجرام فقط', too_good: 'يعد بدخل مرتفع أو مضمون بلا مؤهلات', odd_payment: 'يذكر دفعًا بعملات رقمية أو كروت هدايا' };
async function scamReport(j, company) {
  const reasons = (j.flags ? j.flags.split(',').filter(Boolean) : scamFlags(j.title, j.description, j.requirements)).map(f => FLAG_AR[f] || f);
  if (j.owner_id && company && !JSON.parse(company.profile || '{}').verified) reasons.push('الشركة لم يتم توثيقها بعد من الإدارة');
  if (!/[@]|https?:/.test(`${j.description} ${j.source_url || ''}`) && !j.owner_id) reasons.push('لا يوجد رابط أو وسيلة تواصل واضحة في الإعلان');
  const hard = reasons.filter(r => !/توثيقها|رابط/.test(r)).length;
  const level = hard >= 2 ? 'high' : hard === 1 ? 'medium' : 'low';
  let ai = false;
  if (process.env.LLM_API_KEY) { const o = await llm('You review job ads for scam signs (Egypt context). Reply with ONE short Arabic sentence listing extra red flags, or exactly NONE.', `${j.title}\n${String(j.description).slice(0, 1500)}`, 120); if (o && !/^NONE/i.test(o.trim())) { reasons.push(o.trim()); ai = true; } }
  return { level, reasons, ai };
}
function ruleSummary(j) {
  const d = String(j.description || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
  const sents = d.split(/(?<=[.!؟?])\s+/).filter(x => x.length > 25).slice(0, 3).join(' ');
  return `${j.title} في ${j.company_name}${j.governorate || j.city ? ' (' + (j.governorate || j.city) + ')' : ''}${j.remote ? ' عن بعد' : ''}.${j.skills ? ' المهارات: ' + j.skills + '.' : ''}${sents ? '\n' + sents.slice(0, 400) : ''}`;
}
async function assistant(u, text, ctx = {}) {
  const t = norm(text); const p = JSON.parse(u.profile || '{}'); const lang = /[a-z]{3}/i.test(text) && !/[\u0600-\u06FF]/.test(text) ? 'en' : 'ar';
  const T = (a, e) => lang === 'ar' ? a : e;
  const name = p.full_name || u.name;
  const jobsFor = q => { const prof = p; const rows = db.prepare(`SELECT j.* FROM jobs j WHERE ${q.where.join(' AND ')} ORDER BY posted_at DESC LIMIT 300`).all(...q.args).map(j => jobOut(j, prof)); rows.sort((a, b) => b.match.score - a.match.score); return rows.slice(0, 6); };
  let reply, jobs = [], action = null;
  if (/(cv|سيره ذاتيه|سيرتي)/.test(t) && /(اعمل|انشئ|ساعد|اكتب|حسن|حلل|make|build|improve|analy)/.test(t)) {
    reply = T('تقدر تعمل سيرتك الذاتية من أداة السيرة الذاتية: تحط بياناتك، تختار تصميم، وتنزلها PDF، وفيها تحليل لنقاط القوة والضعف.', 'Use the CV tool: enter your details, pick a design, download as PDF. It also analyzes strengths and weaknesses.'); action = 'cv';
  } else if (/(مقابله|interview)/.test(t)) {
    reply = T(`تجهيز مقابلة العمل:\n1. اتعرف على الشركة وشوف الإعلان تاني.\n2. جهز إجابة قصيرة لسؤال "عرفني بنفسك" (دراستك، مهاراتك، ليه الوظيفة).\n3. جهز مثال واحد تفتخر بيه (مشروع أو تدريب) بالأرقام لو تقدر.\n4. اسأل عن مهام الوظيفة والراتب والدوام بأدب.\n5. وصّل قبل الميعاد بـ 15 دقيقة والبس مناسب.\nجرب تدريب المقابلات في قسم الاختبارات والتدريب.`, 'Interview prep: research the company, prepare a short self-introduction, one proud example with numbers, ask about duties, salary and hours, and arrive 15 minutes early. Try the practice interview in Tests and training.'); action = 'train';
  } else if (/(رساله تقديم|cover letter)/.test(t)) {
    const j = ctx.jobId ? db.prepare('SELECT * FROM jobs WHERE id=?').get(Number(ctx.jobId)) : null;
    if (!j) reply = T('افتح الوظيفة اللي عايز تقدم عليها، وبعدين اطلب مني رسالة التقديم من صفحة الوظيفة.', 'Open the job you want to apply to, then ask me again from that job page.');
    else { const m = match(j, p); reply = T(`السادة الفضلاء في ${j.company_name}،\n\nأتقدم لوظيفة "${j.title}". أنا ${name}${p.qualification ? ` حاصل على ${p.qualification}${p.major ? ' في ' + p.major : ''}` : ''}، ${m.matched.length ? 'ولدي مهارات في ' + m.matched.join(' و') : 'وأتعلم بسرعة وأحب التطوير'}.\n${p.experience ? 'خبراتي: ' + p.experience + '.\n' : ''}يسعدني أن أنضم لفريقكم وأضيف قيمة من أول يوم.\n\nمع خالص التحية،\n${name}${p.phone ? '\n' + p.phone : ''}`, `Dear ${j.company_name} team,\n\nI am applying for "${j.title}". I am ${name}${p.qualification ? ', ' + p.qualification : ''}${m.matched.length ? ', with skills in ' + m.matched.join(', ') : ''}.\n${p.experience ? 'Experience: ' + p.experience + '.\n' : ''}I would be glad to join your team.\n\nBest regards,\n${name}`); }
  } else if (/(مهارات|مهاره).*(اتعلم|تعلم|احتاج)|(skills).*(learn|need)/.test(t)) {
    const top = jobsFor({ where: ["j.status='active'"], args: [] }).slice(0, 6); const cnt = {};
    top.forEach(j => j.match.missing.forEach(k => cnt[k] = (cnt[k] || 0) + 1));
    const miss = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 6).map(x => x[0]);
    reply = miss.length ? T(`أكتر مهارات ناقصة في الوظائف الأنسب لك: ${miss.join('، ')}. ابدأ بأول اتنين، وشوف قسم التدريب.`, `Most common missing skills in your best-matching jobs: ${miss.join(', ')}.`) : T('أضف مهاراتك في ملفك الشخصي الأول عشان أقدر أحدد الناقص.', 'Add your skills to your profile first so I can tell what is missing.'); action = 'train'; jobs = top.slice(0, 3);
  } else {
    const where = ["j.status='active'"], args = []; const parts = [];
    const gov = GOVS.find(g => t.includes(norm(g))); if (gov) { where.push('(j.governorate=? OR j.city LIKE ?)'); args.push(gov, `%${gov}%`); parts.push(gov); }
    if (/(من المنزل|من البيت|عن بعد|remote|work from home)/.test(t)) { where.push('j.remote=1'); parts.push(T('عن بعد', 'remote')); }
    const sm = t.match(/(\d[\d,]{3,})/); if (sm && /(راتب|جنيه|egp|salary)/.test(t)) { const v = Number(sm[1].replace(/,/g, '')); where.push('j.salary_max>=?'); args.push(v); parts.push(T(`راتب من ${v}`, `salary from ${v}`)); }
    if (/(بدون خبره|no experience|حديثي التخرج|fresh)/.test(t)) { where.push("(j.experience='' OR j.experience LIKE '0%' OR j.experience LIKE '%بدون%' OR j.description LIKE '%entry%' OR j.description LIKE '%junior%' OR j.title LIKE '%junior%' OR j.title LIKE '%intern%' OR j.description LIKE '%خريج%')"); parts.push(T('بدون خبرة', 'entry level')); }
    const words = t.split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 2 && !STOP.has(w) && !GOVS.some(g => norm(g) === w) && !/^\d+$/.test(w));
    if (words.length) { where.push('(' + words.map(() => '(lower(j.title) LIKE ? OR lower(j.description) LIKE ? OR lower(j.skills) LIKE ?)').join(' OR ') + ')'); words.forEach(w => { const l = `%${w}%`; args.push(l, l, l); }); parts.push(words.join(' ')); }
    jobs = jobsFor({ where, args });
    if (/(شركات|companies)/.test(t)) { const cs = [...new Set(jobs.map(j => j.company_name))].slice(0, 6); reply = cs.length ? T(`شركات عندها وظائف مناسبة: ${cs.join('، ')}.`, `Companies with matching jobs: ${cs.join(', ')}.`) : T('مفيش شركات مطابقة دلوقتي.', 'No matching companies now.'); }
    else reply = jobs.length ? T(`لقيت ${jobs.length} وظيفة${parts.length ? ' (' + parts.join('، ') + ')' : ''} مرتبة حسب توافقها مع ملفك:`, `Found ${jobs.length} jobs${parts.length ? ' (' + parts.join(', ') + ')' : ''}, ranked by match:`) : T('مفيش وظائف مطابقة في قاعدة البيانات دلوقتي. جرب كلمات تانية أو محافظة تانية. قاعدة الوظائف فيها وظائف الشركات على التطبيق ومصادر عامة معينة، مش كل الإنترنت.', 'No matching jobs in the database right now. Try other words. The database holds company-posted jobs and a few public sources, not the whole internet.');
  }
  if (process.env.LLM_API_KEY) { // optional: rephrase naturally, never invents jobs (jobs come from the DB)
    try {
      const r = await fetch((process.env.LLM_BASE_URL || 'https://api.openai.com/v1') + '/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + process.env.LLM_API_KEY }, signal: AbortSignal.timeout(20000), body: JSON.stringify({ model: process.env.LLM_MODEL || 'gpt-4o-mini', messages: [{ role: 'system', content: 'You are a friendly Egyptian career assistant for the job app Wazzefny Now. Answer in the user language (Egyptian Arabic or English), briefly. Never invent jobs or companies; only mention the jobs given. Draft:' }, { role: 'user', content: `User said: ${text}\nDraft answer: ${reply}\nJobs: ${jobs.map(j => j.title + ' @ ' + j.company_name).join('; ')}` }] }) });
      const d = await r.json(); const out = d.choices?.[0]?.message?.content; if (out) reply = out;
    } catch {}
  }
  logEvent('assistant', { user: u.id, q: String(text).slice(0, 120), found: jobs.length, llm: !!process.env.LLM_API_KEY });
  return { reply, jobs, action, llm: !!process.env.LLM_API_KEY };
}
// ---- API
const need = (res, u, ...roles) => { if (!u) { fail(res, 401, 'login_required'); return false; } if (roles.length && !roles.includes(u.role)) { fail(res, 403, 'forbidden'); return false; } return true; };
const ownerOnlyActive = "j.status='active'";

async function api(req, res, url) {
  const u = userOf(req); const m = req.method; const p = url.pathname.replace(/^\/api/, '');
  if (m !== 'GET' && !(req.headers['content-type'] || '').startsWith('application/') ) return fail(res, 415, 'bad_content_type');
  const readJson = async () => { try { return JSON.parse((await body(req)).toString() || '{}'); } catch { return null; } };
  let mm;
  if (p === '/signup' && m === 'POST') {
    if (limited('su' + req.socket.remoteAddress, 20)) return fail(res, 429, 'too_many');
    const b = await readJson(); if (!b) return fail(res, 400, 'bad_json');
    const email = clip(b.email, 200).trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail(res, 400, 'bad_email');
    if (String(b.password || '').length < 8) return fail(res, 400, 'weak_password');
    if (!['seeker', 'company'].includes(b.role)) return fail(res, 400, 'bad_role');
    if (db.prepare('SELECT 1 FROM users WHERE email=?').get(email)) return fail(res, 409, 'email_taken');
    const isFirst = !db.prepare('SELECT 1 FROM users').get() && process.env.FIRST_USER_ADMIN === '1';
    const r = db.prepare('INSERT INTO users(email,pass,role,name,created,profile) VALUES(?,?,?,?,?,?)').run(email, hash(b.password), (isFirst || (process.env.ADMIN_EMAIL && email === process.env.ADMIN_EMAIL.toLowerCase())) ? 'admin' : b.role, clip(b.name, 120), now(), '{}');
    return login(res, Number(r.lastInsertRowid));
  }
  if (p === '/login' && m === 'POST') {
    if (limited('li' + req.socket.remoteAddress, 15)) return fail(res, 429, 'too_many');
    const b = await readJson(); if (!b) return fail(res, 400, 'bad_json');
    const row = db.prepare('SELECT * FROM users WHERE email=?').get(clip(b.email, 200).trim().toLowerCase());
    if (!row || !verify(String(b.password || ''), row.pass)) return fail(res, 401, 'bad_credentials');
    if (row.disabled) return fail(res, 403, 'disabled');
    return login(res, row.id);
  }
  if (p === '/logout' && m === 'POST') { const t = cookie(req).sid; if (t) db.prepare('DELETE FROM sessions WHERE token=?').run(t); return json(res, 200, { ok: true }, { 'Set-Cookie': 'sid=; Path=/; Max-Age=0' }); }
  if (p === '/me' && m === 'GET') return json(res, 200, { user: pub(u) });
  if (p === '/me' && m === 'PUT') {
    if (!need(res, u)) return; const b = await readJson(); if (!b) return fail(res, 400, 'bad_json');
    const allowed = u.role === 'company' ? ['company_name', 'description', 'website', 'social', 'governorate', 'city', 'phone', 'logo', 'size'] : ['full_name', 'birth', 'country', 'governorate', 'city', 'phone', 'qualification', 'school', 'major', 'grad_year', 'experience', 'skills', 'languages', 'desired_job', 'expected_salary', 'work_type', 'areas', 'about', 'photo', 'cv_text', 'notify_kinds', 'cv_data'];
    const cur = JSON.parse(u.profile || '{}'); for (const k of allowed) if (k in b) cur[k] = clip(b[k], k === 'photo' || k === 'logo' ? 150000 : k === 'cv_data' ? 12000 : 4000);
    if (cur.photo && !/^data:image\/(png|jpeg|webp);base64,/.test(cur.photo)) delete cur.photo;
    if (cur.logo && !/^data:image\/(png|jpeg|webp);base64,/.test(cur.logo)) delete cur.logo;
    db.prepare('UPDATE users SET profile=?, name=? WHERE id=?').run(JSON.stringify(cur), clip(cur.full_name || cur.company_name || u.name, 120), u.id);
    return json(res, 200, { user: pub(db.prepare('SELECT * FROM users WHERE id=?').get(u.id)) });
  }
  if (p === '/me/cv' && m === 'POST') {
    if (!need(res, u, 'seeker')) return;
    let buf; try { buf = await body(req, 3e6); } catch { return fail(res, 413, 'too_large'); }
    if (buf.slice(0, 5).toString() !== '%PDF-') return fail(res, 400, 'not_pdf');
    fs.writeFileSync(path.join(DATA, 'cv', `${u.id}.pdf`), buf);
    const cur = JSON.parse(u.profile || '{}'); cur.cv_file = true; cur.cv_uploaded = now();
    db.prepare('UPDATE users SET profile=? WHERE id=?').run(JSON.stringify(cur), u.id);
    return json(res, 200, { ok: true });
  }
  if ((mm = p.match(/^\/cv\/(\d+)$/)) && m === 'GET') {
    if (!need(res, u)) return; const uid = Number(mm[1]);
    const ok = u.id === uid || u.role === 'admin' || (u.role === 'company' && db.prepare('SELECT 1 FROM applications a JOIN jobs j ON j.id=a.job_id WHERE a.user_id=? AND j.owner_id=?').get(uid, u.id));
    const f = path.join(DATA, 'cv', `${uid}.pdf`);
    if (!ok || !fs.existsSync(f)) return fail(res, 404, 'not_found');
    res.writeHead(200, { 'Content-Type': 'application/pdf', 'Content-Disposition': 'inline; filename="cv.pdf"', 'X-Content-Type-Options': 'nosniff' }); return res.end(fs.readFileSync(f));
  }
  if (p === '/map' && m === 'GET') { return json(res, 200, { counts: db.prepare("SELECT governorate g, count(*) n FROM jobs WHERE status='active' AND governorate<>'' GROUP BY governorate").all() }); }
  if (p === '/jobs' && m === 'GET') {
    const q = url.searchParams; const prof = u?.role === 'seeker' ? JSON.parse(u.profile || '{}') : null;
    const where = [ownerOnlyActive], args = [];
    const text = q.get('q')?.trim(); if (text) { where.push('(j.title LIKE ? OR j.company_name LIKE ? OR j.description LIKE ? OR j.skills LIKE ?)'); const l = `%${text}%`; args.push(l, l, l, l); }
    for (const k of ['governorate', 'city', 'job_type', 'qualification', 'source']) if (q.get(k)) { where.push(`j.${k}=?`); args.push(q.get(k)); }
    if (q.get('remote') === '1') where.push('j.remote=1');
    if (q.get('min_salary')) { where.push('j.salary_max>=?'); args.push(num(q.get('min_salary')) ?? 0); }
    if (q.get('today') === '1') { where.push('j.posted_at>=?'); args.push(new Date(Date.now() - 864e5).toISOString()); }
    const order = q.get('sort') === 'salary' ? 'j.salary_max DESC' : 'j.posted_at DESC';
    let rows = db.prepare(`SELECT j.* FROM jobs j WHERE ${where.join(' AND ')} ORDER BY ${order} LIMIT 400`).all(...args).map(j => jobOut(j, prof));
    if (prof && q.get('sort') === 'match') rows.sort((a, b) => b.match.score - a.match.score);
    const total = rows.length; const off = num(q.get('offset')) || 0;
    return json(res, 200, { total, jobs: rows.slice(off, off + 30) });
  }
  if (p === '/home' && m === 'GET') {
    const prof = u?.role === 'seeker' ? JSON.parse(u.profile || '{}') : {};
    const all = db.prepare(`SELECT j.* FROM jobs j WHERE ${ownerOnlyActive} ORDER BY posted_at DESC LIMIT 500`).all().map(j => jobOut(j, prof));
    const byMatch = [...all].sort((a, b) => b.match.score - a.match.score);
    const day = new Date(Date.now() - 864e5).toISOString();
    const comp = db.prepare(`SELECT u.id, u.name, u.profile, (SELECT count(*) FROM jobs WHERE owner_id=u.id AND status='active') n FROM users u WHERE u.role='company' ORDER BY n DESC LIMIT 6`).all().map(c => ({ id: c.id, name: c.name, n: c.n, verified: !!JSON.parse(c.profile).verified, city: JSON.parse(c.profile).city }));
    return json(res, 200, {
      suggested: byMatch.slice(0, 6), latest: all.slice(0, 6),
      near: prof.governorate ? all.filter(j => j.governorate === prof.governorate || j.city === prof.governorate).slice(0, 6) : [],
      remote: all.filter(j => j.remote).slice(0, 6),
      top_salary: all.filter(j => j.salary_max).sort((a, b) => b.salary_max - a.salary_max).slice(0, 6),
      today: all.filter(j => j.posted_at >= day).slice(0, 6), companies: comp,
      sources: db.prepare(`SELECT source, count(*) n, max(checked_at) last FROM jobs WHERE status='active' GROUP BY source`).all(),
    });
  }
  if ((mm = p.match(/^\/jobs\/(\d+)$/)) && m === 'GET') {
    const j = db.prepare('SELECT * FROM jobs WHERE id=?').get(Number(mm[1]));
    if (!j || (j.status !== 'active' && !(u && (u.id === j.owner_id || u.role === 'admin')))) return fail(res, 404, 'not_found');
    const prof = u?.role === 'seeker' ? JSON.parse(u.profile || '{}') : null;
    const co = j.owner_id ? db.prepare('SELECT id,name,profile FROM users WHERE id=?').get(j.owner_id) : null;
    const cp = co ? JSON.parse(co.profile) : null;
    const out = jobOut(j, prof);
    out.company = co ? { id: co.id, name: co.name, verified: !!cp.verified, logo: cp.logo, website: cp.website, description: cp.description } : null;
    if (u?.role === 'seeker') { out.saved = !!db.prepare('SELECT 1 FROM saved WHERE user_id=? AND job_id=?').get(u.id, j.id); out.application = db.prepare('SELECT id,status,created,updated FROM applications WHERE user_id=? AND job_id=?').get(u.id, j.id) || null; }
    out.scam = await scamReport(j, co);
    out.can_apply_internal = !!j.owner_id && (!j.deadline || j.deadline >= now().slice(0, 10));
    return json(res, 200, { job: out });
  }
  if ((mm = p.match(/^\/jobs\/(\d+)\/summary$/)) && m === 'GET') {
    if (!u) return fail(res, 401, 'auth'); if (limited('sum' + u.id, 60, 3600000)) return fail(res, 429, 'too_many');
    const j = db.prepare("SELECT * FROM jobs WHERE id=? AND status='active'").get(Number(mm[1])); if (!j) return fail(res, 404, 'not_found');
    const o = await llm('Summarize this job ad in 3 short bullet lines in Egyptian-friendly Arabic: duties, requirements, pay/location. Use only facts in the ad.', `${j.title} @ ${j.company_name}\n${String(j.description).slice(0, 3000)}`, 300);
    return json(res, 200, { summary: o || ruleSummary(j), ai: !!o });
  }
  if (p === '/jobs' && m === 'POST') {
    if (!need(res, u, 'company')) return; const b = await readJson(); if (!b) return fail(res, 400, 'bad_json');
    if (!clip(b.title).trim() || !clip(b.description).trim()) return fail(res, 400, 'missing_fields');
    const plan = db.prepare("SELECT count(*) n FROM jobs WHERE owner_id=? AND status IN ('active','pending')").get(u.id).n;
    if (plan >= (PLANS[JSON.parse(u.profile || '{}').plan] || 5)) return fail(res, 402, 'free_plan_limit'); // plan limits: free 5, pro 30, enterprise 200 (plan set by admin; no payments yet)
    const cp = JSON.parse(u.profile || '{}');
    const flags = scamFlags(b.title, b.description, b.requirements);
    const r = db.prepare(`INSERT INTO jobs(owner_id,source,title,company_name,description,requirements,qualification,experience,skills,salary_min,salary_max,governorate,city,remote,job_type,openings,posted_at,deadline,status,flags,checked_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(u.id, 'internal', clip(b.title, 200), cp.company_name || u.name, clip(b.description), clip(b.requirements), clip(b.qualification, 100), clip(b.experience, 100), clip(b.skills, 500), num(b.salary_min), num(b.salary_max), clip(b.governorate, 80), clip(b.city, 80), b.remote ? 1 : 0, clip(b.job_type, 40) || 'full', num(b.openings) || 1, now(), clip(b.deadline, 10) || null, flags.length ? 'pending' : 'active', flags.join(','), now());
    if (!flags.length) notifyMatches(Number(r.lastInsertRowid));
    return json(res, 201, { id: Number(r.lastInsertRowid), status: flags.length ? 'pending' : 'active', flags });
  }
  if ((mm = p.match(/^\/jobs\/(\d+)$/)) && (m === 'PUT' || m === 'DELETE')) {
    const j = db.prepare('SELECT * FROM jobs WHERE id=?').get(Number(mm[1]));
    if (!j || !u || (j.owner_id !== u.id && u.role !== 'admin')) return fail(res, 404, 'not_found');
    if (m === 'DELETE') { db.prepare("UPDATE jobs SET status='closed' WHERE id=?").run(j.id); return json(res, 200, { ok: true }); }
    const b = await readJson(); if (!b) return fail(res, 400, 'bad_json');
    if (b.status === 'closed' || (b.status === 'active' && !j.flags)) db.prepare('UPDATE jobs SET status=? WHERE id=?').run(b.status, j.id);
    return json(res, 200, { ok: true });
  }
  if (p === '/company/jobs' && m === 'GET') {
    if (!need(res, u, 'company')) return;
    const rows = db.prepare(`SELECT j.*, (SELECT count(*) FROM applications a WHERE a.job_id=j.id) applicants FROM jobs j WHERE owner_id=? ORDER BY id DESC`).all(u.id);
    return json(res, 200, { jobs: rows.map(r => jobOut(r)) });
  }
  if ((mm = p.match(/^\/company\/jobs\/(\d+)\/applicants$/)) && m === 'GET') {
    if (!need(res, u, 'company')) return;
    const j = db.prepare('SELECT * FROM jobs WHERE id=? AND owner_id=?').get(Number(mm[1]), u.id); if (!j) return fail(res, 404, 'not_found');
    const q = url.searchParams;
    let rows = db.prepare('SELECT a.*, u.name, u.email, u.profile FROM applications a JOIN users u ON u.id=a.user_id WHERE a.job_id=? ORDER BY a.created DESC').all(j.id).map(a => { const pr = JSON.parse(a.profile); return { id: a.id, interview_at: a.interview_at, tests: db.prepare('SELECT test, max(score*100/total) pct FROM test_results WHERE user_id=? GROUP BY test').all(a.user_id), user_id: a.user_id, name: a.name, email: a.email, phone: pr.phone, qualification: pr.qualification, major: pr.major, experience: pr.experience, skills: pr.skills, languages: pr.languages, about: pr.about, has_cv: !!pr.cv_file, cover: a.cover, status: a.status, created: a.created, match: match(j, pr) }; });
    if (q.get('qualification')) rows = rows.filter(r => r.qualification === q.get('qualification'));
    if (q.get('skill')) rows = rows.filter(r => toks(r.skills).some(s => s.includes(q.get('skill').toLowerCase())));
    if (q.get('min_match')) rows = rows.filter(r => r.match.score >= Number(q.get('min_match')));
    if (q.get('status')) rows = rows.filter(r => r.status === q.get('status'));
    rows.sort((a, b) => b.match.score - a.match.score);
    // first time the company opens an applicant list, newly applied -> viewed
    db.prepare("UPDATE applications SET status='viewed', updated=? WHERE job_id=? AND status='applied'").run(now(), j.id);
    return json(res, 200, { job: jobOut(j), applicants: rows });
  }
  if ((mm = p.match(/^\/applications\/(\d+)$/)) && m === 'PUT') {
    if (!need(res, u, 'company')) return; const b = await readJson(); if (!b || !STATUSES.includes(b.status)) return fail(res, 400, 'bad_status'); if (b.interview_at && !/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(b.interview_at)) return fail(res, 400, 'bad_date');
    const a = db.prepare('SELECT a.* FROM applications a JOIN jobs j ON j.id=a.job_id WHERE a.id=? AND j.owner_id=?').get(Number(mm[1]), u.id); if (!a) return fail(res, 404, 'not_found');
    db.prepare('UPDATE applications SET status=?, updated=?, interview_at=COALESCE(?, interview_at) WHERE id=?').run(b.status, now(), b.interview_at || null, a.id);
    if (a.status !== b.status) notify(a.user_id, 'status:' + b.status, db.prepare('SELECT title FROM jobs WHERE id=?').get(a.job_id).title, `job-${a.job_id}`, `status:${a.id}:${b.status}`);
    return json(res, 200, { ok: true });
  }
  if ((mm = p.match(/^\/jobs\/(\d+)\/apply$/)) && m === 'POST') {
    if (!need(res, u, 'seeker')) return; const b = await readJson(); if (!b) return fail(res, 400, 'bad_json');
    const j = db.prepare("SELECT * FROM jobs WHERE id=? AND status='active'").get(Number(mm[1]));
    if (!j) return fail(res, 404, 'not_found'); if (!j.owner_id) return fail(res, 400, 'external_job');
    if (j.deadline && j.deadline < now().slice(0, 10)) return fail(res, 400, 'deadline_passed');
    const pr = JSON.parse(u.profile || '{}'); if (!pr.full_name && !u.name) return fail(res, 400, 'profile_incomplete');
    try { db.prepare('INSERT INTO applications(job_id,user_id,cover,status,created,updated) VALUES(?,?,?,?,?,?)').run(j.id, u.id, clip(b.cover, 3000), 'applied', now(), now()); } catch { return fail(res, 409, 'already_applied'); }
    notify(j.owner_id, 'applicant', `${u.name}: ${j.title}`, `applicants-${j.id}`);
    return json(res, 201, { ok: true });
  }
  if ((mm = p.match(/^\/applications\/(\d+)$/)) && m === 'DELETE') {
    if (!need(res, u, 'seeker')) return; const r = db.prepare('DELETE FROM applications WHERE id=? AND user_id=?').run(Number(mm[1]), u.id); return r.changes ? json(res, 200, { ok: true }) : fail(res, 404, 'not_found');
  }
  if (p === '/applications' && m === 'GET') {
    if (!need(res, u, 'seeker')) return;
    const rows = db.prepare('SELECT a.id, a.status, a.created, a.updated, a.cover, a.interview_at, j.id job_id, j.title, j.company_name FROM applications a JOIN jobs j ON j.id=a.job_id WHERE a.user_id=? ORDER BY a.created DESC').all(u.id);
    return json(res, 200, { applications: rows });
  }
  if (p === '/saved' && m === 'GET') {
    if (!need(res, u, 'seeker')) return; const prof = JSON.parse(u.profile || '{}');
    return json(res, 200, { jobs: db.prepare('SELECT j.* FROM saved s JOIN jobs j ON j.id=s.job_id WHERE s.user_id=?').all(u.id).map(j => jobOut(j, prof)) });
  }
  if ((mm = p.match(/^\/saved\/(\d+)$/)) && (m === 'PUT' || m === 'DELETE')) {
    if (!need(res, u, 'seeker')) return; const id = Number(mm[1]);
    if (m === 'PUT') db.prepare('INSERT OR IGNORE INTO saved VALUES(?,?)').run(u.id, id); else db.prepare('DELETE FROM saved WHERE user_id=? AND job_id=?').run(u.id, id);
    return json(res, 200, { ok: true });
  }
  if ((mm = p.match(/^\/jobs\/(\d+)\/report$/)) && m === 'POST') {
    if (!need(res, u)) return; const b = await readJson(); if (!b) return fail(res, 400, 'bad_json');
    db.prepare('INSERT INTO reports(job_id,user_id,reason,created) VALUES(?,?,?,?)').run(Number(mm[1]), u.id, clip(b.reason, 1000), now()); return json(res, 201, { ok: true });
  }
  if ((mm = p.match(/^\/companies\/(\d+)$/)) && m === 'GET') {
    const c = db.prepare("SELECT id,name,profile FROM users WHERE id=? AND role='company'").get(Number(mm[1])); if (!c) return fail(res, 404, 'not_found');
    const pr = JSON.parse(c.profile); delete pr.phone;
    const jobs = db.prepare("SELECT * FROM jobs WHERE owner_id=? AND status='active' ORDER BY posted_at DESC").all(c.id).map(j => jobOut(j));
    return json(res, 200, { company: { id: c.id, name: c.name, ...pr }, jobs });
  }
  if (p === '/assistant' && m === 'POST') {
    if (!need(res, u, 'seeker')) return; if (limited('ai' + u.id, 40, 3600000)) return fail(res, 429, 'too_many');
    const b = await readJson(); if (!b || !clip(b.message, 500).trim()) return fail(res, 400, 'bad');
    return json(res, 200, await assistant(u, clip(b.message, 500), { jobId: b.jobId }));
  }
  if (p === '/threads' && m === 'GET') {
    if (!need(res, u, 'seeker', 'company')) return;
    const rows = db.prepare(`SELECT other, max(id) last_id, sum(CASE WHEN to_id=? AND read=0 THEN 1 ELSE 0 END) unread FROM (SELECT id, CASE WHEN from_id=? THEN to_id ELSE from_id END other, to_id, read FROM messages WHERE from_id=? OR to_id=?) GROUP BY other ORDER BY last_id DESC`).all(u.id, u.id, u.id, u.id);
    return json(res, 200, { threads: rows.map(r => ({ id: r.other, name: db.prepare('SELECT name FROM users WHERE id=?').get(r.other)?.name, unread: r.unread, last: db.prepare('SELECT body,created FROM messages WHERE id=?').get(r.last_id) })) });
  }
  const canChat = (a, b) => db.prepare(`SELECT 1 FROM applications ap JOIN jobs j ON j.id=ap.job_id WHERE (ap.user_id=? AND j.owner_id=?) OR (ap.user_id=? AND j.owner_id=?)`).get(a, b, b, a);
  if (p === '/messages' && m === 'GET') {
    if (!need(res, u, 'seeker', 'company')) return; const w = Number(url.searchParams.get('with'));
    if (!canChat(u.id, w)) return fail(res, 403, 'forbidden');
    db.prepare('UPDATE messages SET read=1 WHERE to_id=? AND from_id=?').run(u.id, w);
    return json(res, 200, { messages: db.prepare('SELECT id,from_id,body,cv,created FROM messages WHERE (from_id=? AND to_id=?) OR (from_id=? AND to_id=?) ORDER BY id LIMIT 300').all(u.id, w, w, u.id), me: u.id });
  }
  if (p === '/messages' && m === 'POST') {
    if (!need(res, u, 'seeker', 'company')) return; if (limited('msg' + u.id, 60, 3600000)) return fail(res, 429, 'too_many');
    const b = await readJson(); if (!b || !clip(b.body, 2000).trim()) return fail(res, 400, 'bad'); const to = Number(b.to);
    if (!canChat(u.id, to)) return fail(res, 403, 'forbidden');
    const cv = b.cv && u.role === 'seeker' && JSON.parse(u.profile || '{}').cv_file ? 1 : 0;
    db.prepare('INSERT INTO messages(from_id,to_id,body,cv,created) VALUES(?,?,?,?,?)').run(u.id, to, clip(b.body, 2000), cv, now());
    notify(to, 'message', u.name, `chat-${u.id}`, `msg:${u.id}:${Date.now()}`); return json(res, 201, { ok: true });
  }
  if (p === '/tests/result' && m === 'POST') {
    if (!need(res, u, 'seeker')) return; const b = await readJson(); if (!b) return fail(res, 400, 'bad');
    const total = num(b.total), score = num(b.score); if (!total || score === null || score > total || !/^[a-z0-9-]{2,30}$/.test(String(b.test))) return fail(res, 400, 'bad');
    db.prepare('INSERT INTO test_results(user_id,test,score,total,created) VALUES(?,?,?,?,?)').run(u.id, b.test, score, total, now()); return json(res, 201, { ok: true });
  }
  if (p === '/admin/plan' && m === 'POST') { if (!need(res, u, 'admin')) return; const b = await readJson(); if (!b || !PLANS[b.plan]) return fail(res, 400, 'bad'); const c = db.prepare("SELECT * FROM users WHERE id=? AND role='company'").get(Number(b.id)); if (!c) return fail(res, 404, 'nf'); const pr = JSON.parse(c.profile); pr.plan = b.plan; db.prepare('UPDATE users SET profile=? WHERE id=?').run(JSON.stringify(pr), c.id); return json(res, 200, { ok: true }); }
  if (p === '/notifications' && m === 'GET') {
    if (!need(res, u)) return;
    if (u.role === 'seeker') { // deadline reminders for saved jobs (once per job)
      const soon = new Date(Date.now() + 3 * 864e5).toISOString().slice(0, 10), today = now().slice(0, 10);
      for (const j of db.prepare("SELECT j.id,j.title FROM saved s JOIN jobs j ON j.id=s.job_id WHERE s.user_id=? AND j.status='active' AND j.deadline BETWEEN ? AND ?").all(u.id, today, soon)) notify(u.id, 'deadline', j.title, `job-${j.id}`, `deadline:${j.id}`);
    }
    const rows = db.prepare('SELECT id,kind,title,link,read,created FROM notifications WHERE user_id=? ORDER BY id DESC LIMIT 60').all(u.id);
    return json(res, 200, { unread: rows.filter(r => !r.read).length, notifications: rows });
  }
  if (p === '/notifications/read' && m === 'POST') { if (!need(res, u)) return; db.prepare('UPDATE notifications SET read=1 WHERE user_id=?').run(u.id); return json(res, 200, { ok: true }); }
  // admin
  if (p === '/admin/stats' && m === 'GET') {
    if (!need(res, u, 'admin')) return; const c = q => db.prepare(q).get().n;
    return json(res, 200, { users: c('SELECT count(*) n FROM users'), seekers: c("SELECT count(*) n FROM users WHERE role='seeker'"), companies: c("SELECT count(*) n FROM users WHERE role='company'"), jobs: c("SELECT count(*) n FROM jobs WHERE status='active'"), applications: c('SELECT count(*) n FROM applications'), pending_jobs: c("SELECT count(*) n FROM jobs WHERE status='pending'"), unverified_companies: c("SELECT count(*) n FROM users WHERE role='company' AND profile NOT LIKE '%\"verified\":true%'"), open_reports: c('SELECT count(*) n FROM reports WHERE resolved=0'),
      pending: db.prepare("SELECT id,title,company_name,flags,source FROM jobs WHERE status='pending' LIMIT 50").all(), reports: db.prepare('SELECT r.id, r.job_id, r.reason, j.title FROM reports r LEFT JOIN jobs j ON j.id=r.job_id WHERE resolved=0 LIMIT 50').all(),
      company_list: db.prepare("SELECT id,name,email,profile FROM users WHERE role='company' LIMIT 100").all().map(x => ({ id: x.id, name: x.name, email: x.email, verified: !!JSON.parse(x.profile).verified, plan: JSON.parse(x.profile).plan || 'free' })), sources: Object.entries(SOURCES).map(([k, s]) => ({ key: k, name: s.name })), logs: db.prepare('SELECT kind,detail,ts FROM logs ORDER BY id DESC LIMIT 15').all() });
  }
  if (p === '/admin/job' && m === 'POST') { if (!need(res, u, 'admin')) return; const b = await readJson(); if (!b || !['active', 'hidden'].includes(b.status)) return fail(res, 400, 'bad'); db.prepare('UPDATE jobs SET status=? WHERE id=?').run(b.status, Number(b.id)); if (b.status === 'active') notifyMatches(Number(b.id)); return json(res, 200, { ok: true }); }
  if (p === '/admin/report' && m === 'POST') { if (!need(res, u, 'admin')) return; const b = await readJson(); if (!b) return fail(res, 400, 'bad'); db.prepare('UPDATE reports SET resolved=1 WHERE id=?').run(Number(b.id)); if (b.hide) db.prepare("UPDATE jobs SET status='hidden' WHERE id=?").run(Number(b.job_id)); return json(res, 200, { ok: true }); }
  if (p === '/admin/verify' && m === 'POST') { if (!need(res, u, 'admin')) return; const b = await readJson(); if (!b) return fail(res, 400, 'bad'); const c = db.prepare("SELECT * FROM users WHERE id=? AND role='company'").get(Number(b.id)); if (!c) return fail(res, 404, 'nf'); const pr = JSON.parse(c.profile); pr.verified = !!b.verified; db.prepare('UPDATE users SET profile=? WHERE id=?').run(JSON.stringify(pr), c.id); return json(res, 200, { ok: true }); }
  if (p === '/admin/hunter' && m === 'POST') { if (!need(res, u, 'admin')) return; const b = await readJson(); const log = await runHunter(b?.source); logEvent('hunter', log); return json(res, 200, { log }); }
  if (p === '/admin/users' && m === 'GET') { if (!need(res, u, 'admin')) return; return json(res, 200, { users: db.prepare('SELECT id,email,role,name,created,disabled FROM users ORDER BY id DESC LIMIT 200').all() }); }
  if (p === '/admin/user' && m === 'POST') { if (!need(res, u, 'admin')) return; const b = await readJson(); if (!b || Number(b.id) === u.id) return fail(res, 400, 'bad'); db.prepare('UPDATE users SET disabled=? WHERE id=?').run(b.disabled ? 1 : 0, Number(b.id)); if (b.disabled) db.prepare('DELETE FROM sessions WHERE user_id=?').run(Number(b.id)); return json(res, 200, { ok: true }); }
  return fail(res, 404, 'no_route');
}
function login(res, id) {
  const tok = crypto.randomBytes(32).toString('hex'); db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(tok, id, Date.now() + 30 * 864e5);
  const secure = process.env.INSECURE_COOKIE === '1' ? '' : ' Secure;';
  json(res, 200, { user: pub(db.prepare('SELECT * FROM users WHERE id=?').get(id)) }, { 'Set-Cookie': `sid=${tok}; Path=/; HttpOnly;${secure} SameSite=Lax; Max-Age=${30 * 86400}` });
}

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('Referrer-Policy', 'same-origin');
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    let f = path.join(ROOT, 'public', url.pathname === '/' ? 'index.html' : url.pathname);
    if (!f.startsWith(path.join(ROOT, 'public')) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(ROOT, 'public', 'index.html');
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(fs.readFileSync(f));
  } catch (e) { console.error(e); if (!res.headersSent) fail(res, 500, 'server_error'); else res.end(); }
}).listen(PORT, () => console.log('Wazzefny Now on :' + PORT));
if (process.env.HUNTER_EVERY_HOURS) { setInterval(async () => { const l = await runHunter(); logEvent('hunter-auto', l); db.prepare("SELECT id FROM jobs WHERE status='active' AND checked_at>=?").all(new Date(Date.now() - 60000).toISOString()).slice(0, 200).forEach(r => notifyMatches(r.id)); }, Number(process.env.HUNTER_EVERY_HOURS) * 3600e3); }
// on hosts with a wiped disk: if there are no jobs after boot, import once from the public APIs
if (process.env.HUNTER_EVERY_HOURS) setTimeout(async () => { try { if (!db.prepare("SELECT 1 FROM jobs LIMIT 1").get()) logEvent('hunter-boot', await runHunter()); } catch {} }, 15000);
