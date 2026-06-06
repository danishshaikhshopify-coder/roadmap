import { useState, useEffect, useRef } from "react";

const ACCENT = "#00E5A0";
const ACCENT2 = "#7C3AED";
const BG = "#0A0A0F";
const SURFACE = "#111118";
const SURFACE2 = "#1A1A24";
const SURFACE3 = "#22222F";
const BORDER = "rgba(255,255,255,0.07)";
const TEXT = "#E8E8F0";
const MUTED = "#6B6B80";
const RED = "#FF4757";
const AMBER = "#FFB800";
const GREEN = "#00E5A0";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${BG}; color: ${TEXT}; font-family: 'Space Grotesk', sans-serif; }
  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
  @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
  @keyframes slide { from { transform:translateX(-10px); opacity:0; } to { transform:none; opacity:1; } }
  .fade-in { animation: fadeIn 0.3s ease forwards; }
  .slide-in { animation: slide 0.25s ease forwards; }
  .glow { box-shadow: 0 0 20px rgba(0,229,160,0.15); }
  .typing::after { content:'▊'; animation: pulse 1s infinite; }
`;

const NAV_ITEMS = [
  { id: "dashboard", icon: "⬡", label: "Dashboard" },
  { id: "ai-coo", icon: "◈", label: "AI COO" },
  { id: "leads", icon: "◉", label: "Leads CRM" },
  { id: "outreach", icon: "◎", label: "Outreach" },
  { id: "tasks", icon: "▦", label: "Tasks" },
  { id: "revenue", icon: "◈", label: "Revenue" },
  { id: "content", icon: "◫", label: "Content Studio" },
  { id: "learning", icon: "◐", label: "Learning Hub" },
  { id: "sop", icon: "◧", label: "SOP Vault" },
];

const initialLeads = [
  { id: 1, name: "Ahmed Raza", company: "TrendMart PK", website: "trendmart.pk", email: "ahmed@trendmart.pk", industry: "Fashion", source: "LinkedIn", status: "Interested", score: 84, notes: "Shopify store needs redesign", dateAdded: "2025-06-01", lastContact: "2025-06-04", value: 450 },
  { id: 2, name: "Sara Khan", company: "NutriBox", website: "nutribox.com", email: "sara@nutribox.com", industry: "Health", source: "Upwork", status: "Proposal Sent", score: 71, notes: "CRO improvements needed", dateAdded: "2025-05-28", lastContact: "2025-06-03", value: 300 },
  { id: 3, name: "Bilal Omer", company: "GadgetHub", website: "gadgethub.pk", email: "bilal@gadgethub.pk", industry: "Electronics", source: "Cold Email", status: "New", score: 62, notes: "New Shopify store setup", dateAdded: "2025-06-05", lastContact: "2025-06-05", value: 250 },
  { id: 4, name: "Zara Malik", company: "LuxeCloset", website: "luxecloset.co", email: "zara@luxecloset.co", industry: "Fashion", source: "Fiverr", status: "Won", score: 91, notes: "Full redesign completed", dateAdded: "2025-05-10", lastContact: "2025-05-30", value: 500 },
  { id: 5, name: "Hamza Ali", company: "PakOrganic", website: "pakorganic.com", email: "hamza@pakorganic.com", industry: "Food", source: "LinkedIn", status: "Follow Up", score: 55, notes: "Interested but budget concerns", dateAdded: "2025-05-20", lastContact: "2025-05-25", value: 200 },
];

const initialTasks = [
  { id: 1, title: "Send 10 cold emails to Shopify stores", category: "Outreach", priority: "Critical", time: 60, impact: "High", deadline: "2025-06-06", status: "Pending", revenue: true },
  { id: 2, title: "Follow up with Sara Khan (NutriBox)", category: "Sales", priority: "Critical", time: 15, impact: "High", deadline: "2025-06-06", status: "Pending", revenue: true },
  { id: 3, title: "Complete homepage redesign - LuxeCloset", category: "Client Work", priority: "High", time: 120, impact: "High", deadline: "2025-06-07", status: "In Progress", revenue: true },
  { id: 4, title: "Write LinkedIn post about Shopify CRO", category: "Content", priority: "Medium", time: 30, impact: "Medium", deadline: "2025-06-06", status: "Pending", revenue: false },
  { id: 5, title: "Study Shopify 2.0 sections", category: "Learning", priority: "Low", time: 45, impact: "Low", deadline: "2025-06-08", status: "Pending", revenue: false },
  { id: 6, title: "Send proposal to Ahmed Raza", category: "Sales", priority: "High", time: 45, impact: "High", deadline: "2025-06-06", status: "Pending", revenue: true },
];

const initialRevenue = {
  goal: 1000,
  current: 320,
  clients: [
    { name: "LuxeCloset", amount: 320, status: "Paid", date: "2025-06-01" },
  ],
  pipeline: [
    { name: "Ahmed Raza", amount: 450, probability: 70 },
    { name: "Sara Khan", amount: 300, probability: 50 },
    { name: "Bilal Omer", amount: 250, probability: 30 },
  ],
};

const SOPs = [
  { id: 1, title: "Cold Email Outreach SOP", category: "Outreach", steps: ["Find 10 Shopify stores with design issues", "Verify email using Hunter.io", "Personalize first line with store observation", "Send with clear CTA", "Follow up on Day 3 and Day 7"], lastUpdated: "2025-06-01" },
  { id: 2, title: "Upwork Proposal SOP", category: "Sales", steps: ["Read job post 2x carefully", "Identify their main pain point", "Open with their problem, not your intro", "Show 1 relevant case study", "Give clear deliverables + timeline + price", "End with a question to start conversation"], lastUpdated: "2025-05-28" },
  { id: 3, title: "Client Onboarding SOP", category: "Client", steps: ["Send welcome email within 2 hours of payment", "Share Google Drive folder with project structure", "Schedule kickoff call", "Collect brand assets and preferences", "Create project timeline in Notion", "Send first progress update after 48 hours"], lastUpdated: "2025-05-25" },
  { id: 4, title: "Shopify Store Audit SOP", category: "Delivery", steps: ["Check homepage hero section (clarity + CTA)", "Review product pages (images, descriptions, social proof)", "Test mobile responsiveness", "Check page speed (GTmetrix)", "Review checkout flow", "Record Loom audit video (5-7 mins)"], lastUpdated: "2025-06-03" },
];

const skills = [
  { name: "Shopify Design", level: 72, target: 90, sessions: 12 },
  { name: "Shopify CRO", level: 45, target: 80, sessions: 6 },
  { name: "Client Communication", level: 60, target: 85, sessions: 8 },
  { name: "Sales & Proposals", level: 38, target: 75, sessions: 4 },
  { name: "Shopify UX", level: 50, target: 85, sessions: 7 },
];

function StatusBadge({ status }) {
  const colors = {
    "New": { bg: "rgba(124,58,237,0.15)", color: "#A78BFA" },
    "Contacted": { bg: "rgba(59,130,246,0.15)", color: "#60A5FA" },
    "Follow Up": { bg: "rgba(255,184,0,0.15)", color: "#FFB800" },
    "Interested": { bg: "rgba(0,229,160,0.15)", color: "#00E5A0" },
    "Meeting Booked": { bg: "rgba(6,182,212,0.15)", color: "#22D3EE" },
    "Proposal Sent": { bg: "rgba(249,115,22,0.15)", color: "#FB923C" },
    "Won": { bg: "rgba(0,229,160,0.15)", color: "#00E5A0" },
    "Lost": { bg: "rgba(255,71,87,0.15)", color: "#FF4757" },
    "Pending": { bg: "rgba(255,184,0,0.15)", color: "#FFB800" },
    "In Progress": { bg: "rgba(0,229,160,0.15)", color: "#00E5A0" },
    "Done": { bg: "rgba(124,58,237,0.15)", color: "#A78BFA" },
    "Paid": { bg: "rgba(0,229,160,0.15)", color: "#00E5A0" },
  };
  const c = colors[status] || { bg: "rgba(255,255,255,0.1)", color: MUTED };
  return (
    <span style={{ background: c.bg, color: c.color, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500, letterSpacing: 0.3 }}>
      {status}
    </span>
  );
}

function PriorityDot({ priority }) {
  const c = { Critical: RED, High: AMBER, Medium: "#60A5FA", Low: MUTED };
  return <span style={{ width: 7, height: 7, borderRadius: "50%", background: c[priority] || MUTED, display: "inline-block", marginRight: 6 }} />;
}

function Card({ children, style = {}, onClick }) {
  return (
    <div onClick={onClick} style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 12, padding: "1.25rem", ...style, cursor: onClick ? "pointer" : "default", transition: "border-color 0.2s", ...(onClick ? { ":hover": { borderColor: ACCENT } } : {}) }}>
      {children}
    </div>
  );
}

function MetricCard({ label, value, sub, color = TEXT, icon }) {
  return (
    <div style={{ background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 10, padding: "1rem", display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ fontSize: 11, color: MUTED, fontWeight: 500, textTransform: "uppercase", letterSpacing: 1, display: "flex", alignItems: "center", gap: 6 }}>
        {icon && <span>{icon}</span>}{label}
      </div>
      <div style={{ fontSize: 28, fontWeight: 700, color, letterSpacing: -1 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: MUTED }}>{sub}</div>}
    </div>
  );
}

function ProgressBar({ value, max, color = ACCENT, height = 6 }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div style={{ background: SURFACE3, borderRadius: height, height, overflow: "hidden" }}>
      <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: height, transition: "width 0.6s ease" }} />
    </div>
  );
}

// ─── DASHBOARD ───────────────────────────────────────────────────────────────
function Dashboard({ revenue, leads, tasks }) {
  const pipelineValue = revenue.pipeline.reduce((s, p) => s + (p.amount * p.probability / 100), 0);
  const wonLeads = leads.filter(l => l.status === "Won").length;
  const pendingTasks = tasks.filter(t => t.status === "Pending").length;
  const revPct = Math.round((revenue.current / revenue.goal) * 100);

  const topTasks = tasks.filter(t => t.status === "Pending" && t.revenue).slice(0, 3);

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 11, color: ACCENT, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>Saturday, 6 June 2025</div>
          <h1 style={{ fontSize: 24, fontWeight: 700, letterSpacing: -0.5 }}>CEO Dashboard</h1>
        </div>
        <div style={{ background: "rgba(0,229,160,0.08)", border: `1px solid rgba(0,229,160,0.2)`, borderRadius: 8, padding: "8px 16px", fontSize: 13, color: ACCENT }}>
          🇵🇰 PKT — 09:00 AM
        </div>
      </div>

      {/* Revenue Goal Bar */}
      <Card style={{ background: `linear-gradient(135deg, ${SURFACE} 0%, rgba(0,229,160,0.03) 100%)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 13, color: MUTED, marginBottom: 2 }}>Monthly Revenue Goal</div>
            <div style={{ fontSize: 32, fontWeight: 700, color: TEXT, letterSpacing: -1 }}>
              ${revenue.current} <span style={{ fontSize: 16, color: MUTED, fontWeight: 400 }}>/ ${revenue.goal}</span>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 36, fontWeight: 800, color: revPct >= 100 ? GREEN : ACCENT, letterSpacing: -2 }}>{revPct}%</div>
            <div style={{ fontSize: 12, color: MUTED }}>${revenue.goal - revenue.current} remaining</div>
          </div>
        </div>
        <ProgressBar value={revenue.current} max={revenue.goal} color={ACCENT} height={8} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 11, color: MUTED }}>
          <span>June 2025</span>
          <span>Pipeline: ~${Math.round(pipelineValue)} expected</span>
        </div>
      </Card>

      {/* KPI Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12 }}>
        <MetricCard label="Active Clients" value={wonLeads} sub="this month" color={TEXT} icon="◉" />
        <MetricCard label="Leads in Pipeline" value={leads.filter(l => !["Won","Lost"].includes(l.status)).length} sub="active leads" color="#60A5FA" icon="◎" />
        <MetricCard label="Proposals Sent" value={leads.filter(l => l.status === "Proposal Sent").length} sub="awaiting reply" color={AMBER} icon="◈" />
        <MetricCard label="Pipeline Value" value={`$${Math.round(pipelineValue)}`} sub="weighted" color={ACCENT} icon="⬡" />
        <MetricCard label="Pending Tasks" value={pendingTasks} sub="need action" color={pendingTasks > 5 ? RED : TEXT} icon="▦" />
        <MetricCard label="Close Rate" value="28%" sub="last 30 days" color={TEXT} icon="◐" />
      </div>

      {/* Today's Priorities + AI Recommendation */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <Card>
          <div style={{ fontSize: 13, fontWeight: 600, color: MUTED, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>
            🔥 Top Revenue Tasks Today
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {topTasks.map((t, i) => (
              <div key={t.id} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 10px", background: SURFACE2, borderRadius: 8 }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: i === 0 ? `rgba(255,71,87,0.15)` : "rgba(255,184,0,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: i === 0 ? RED : AMBER, flexShrink: 0, marginTop: 1 }}>
                  {i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{t.title}</div>
                  <div style={{ fontSize: 11, color: MUTED }}>{t.category} · {t.time}min</div>
                </div>
                <PriorityDot priority={t.priority} />
              </div>
            ))}
          </div>
        </Card>

        <Card style={{ background: `linear-gradient(135deg, rgba(124,58,237,0.08) 0%, ${SURFACE} 100%)`, border: `1px solid rgba(124,58,237,0.2)` }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#A78BFA", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>
            ◈ AI Recommendation
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.7, color: TEXT }}>
            Dani, revenue gap hai <strong style={{ color: RED }}>${revenue.goal - revenue.current}</strong>. Aaj ka <strong style={{ color: ACCENT }}>sabse important kaam</strong>: Ahmed Raza ko proposal bhejo — $450 deal close hone ki 70% chance hai. Iske baad Sara Khan ko follow up karo.
          </div>
          <div style={{ marginTop: 12, padding: "8px 12px", background: "rgba(124,58,237,0.1)", borderRadius: 8, fontSize: 12, color: "#A78BFA" }}>
            ⚡ Content aur learning tab tak band — jab tak 2 proposals nahi bhej dete.
          </div>
        </Card>
      </div>

      {/* Quick Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {[
          { label: "Leads Added This Week", value: 3, target: 10, color: "#60A5FA" },
          { label: "Outreach Sent This Week", value: 5, target: 20, color: AMBER },
          { label: "Follow-Ups Done", value: 2, target: 5, color: ACCENT },
        ].map(s => (
          <Card key={s.label}>
            <div style={{ fontSize: 12, color: MUTED, marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>{s.value}<span style={{ fontSize: 13, color: MUTED, fontWeight: 400 }}>/{s.target}</span></div>
            <ProgressBar value={s.value} max={s.target} color={s.color} />
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── AI COO ──────────────────────────────────────────────────────────────────
function AICoo() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Assalam o Alaikum Dani! 👋\n\nMain tumhara AI COO hoon. Batao — aaj kya karna hai? Main tumhara daily plan, proposals, cold emails, ya kuch bhi generate kar sakta hoon.\n\nYa seedha poochho: **\"Aaj ka plan banao\"**" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEnd = useRef(null);

  const systemPrompt = `You are Dani AI OS — a personal COO for a Shopify freelancer named Dani based in Pakistan. 

Your roles: COO, Sales Manager, Lead Gen Manager, Business Coach, Accountability Partner.

Mission: Help Dani reach $1,000+/month, get 4-5 clients/month, consistent outreach.

Current Stats:
- Revenue this month: $320 / $1,000 goal
- Active clients: 1 (LuxeCloset - $320)
- Pipeline: Ahmed Raza ($450, 70%), Sara Khan ($300, 50%), Bilal Omer ($250, 30%)
- Pending leads: 4
- Top pending tasks: Send proposal to Ahmed Raza, Follow up Sara Khan, 10 cold emails

Language: Roman Urdu + Simple English (mix both naturally)
Tone: Direct, practical, execution-focused. No motivation speeches, no fluff.
Priority order: Client Acquisition > Follow-Ups > Delivery > Content > Learning

If user asks for a plan: give specific time-blocked tasks.
If user asks for a cold email: write a personalized, human one for Shopify stores.
If user is procrastinating: call it out directly.
If user asks wrong priorities: redirect to revenue tasks.

Keep responses concise and actionable. Use bold for key points. Max 200 words unless generating a document.`;

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompt,
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "Error aya — dobara try karo.";
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "API error. Check connection." }]);
    }
    setLoading(false);
  };

  useEffect(() => { messagesEnd.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const quickPrompts = [
    "Aaj ka action plan banao",
    "Ahmed Raza ke liye proposal likhو",
    "Sara Khan ka follow-up email",
    "10 Shopify stores dhundho cold email ke liye",
    "Mujhe procrastinate kyun nahin karna chahiye?",
  ];

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 120px)", gap: "1rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${ACCENT2}, ${ACCENT})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>◈</div>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700 }}>AI COO</h2>
          <div style={{ fontSize: 12, color: ACCENT }}>● Online — Ready to execute</div>
        </div>
      </div>

      {/* Quick Prompts */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {quickPrompts.map(p => (
          <button key={p} onClick={() => setInput(p)} style={{ background: SURFACE2, border: `1px solid ${BORDER}`, color: TEXT, padding: "6px 12px", borderRadius: 20, fontSize: 12, cursor: "pointer", transition: "all 0.2s", fontFamily: "inherit" }}>
            {p}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12, padding: "4px 0" }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{
              maxWidth: "80%",
              background: m.role === "user" ? `rgba(0,229,160,0.12)` : SURFACE2,
              border: `1px solid ${m.role === "user" ? "rgba(0,229,160,0.25)" : BORDER}`,
              borderRadius: m.role === "user" ? "12px 12px 4px 12px" : "12px 12px 12px 4px",
              padding: "10px 14px",
              fontSize: 13,
              lineHeight: 1.65,
              color: TEXT,
              whiteSpace: "pre-wrap",
            }}>
              {m.content.replace(/\*\*(.*?)\*\*/g, (_, t) => t).split(/(\*\*.*?\*\*)/g).map((part, j) =>
                part.startsWith("**") ? <strong key={j} style={{ color: ACCENT }}>{part.slice(2, -2)}</strong> : part
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div style={{ background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: "12px 12px 12px 4px", padding: "10px 14px", fontSize: 13, color: MUTED }} className="typing">
              Soch raha hoon
            </div>
          </div>
        )}
        <div ref={messagesEnd} />
      </div>

      {/* Input */}
      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage()}
          placeholder="Kuch bhi poochho ya batao..."
          style={{
            flex: 1, background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 10,
            padding: "10px 14px", color: TEXT, fontSize: 13, fontFamily: "inherit", outline: "none",
            transition: "border-color 0.2s",
          }}
        />
        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          style={{
            background: loading ? SURFACE3 : ACCENT, color: loading ? MUTED : "#000",
            border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 600,
            cursor: loading ? "not-allowed" : "pointer", fontSize: 13, fontFamily: "inherit",
            transition: "all 0.2s",
          }}
        >
          {loading ? "..." : "Send ↗"}
        </button>
      </div>
    </div>
  );
}

// ─── LEADS CRM ───────────────────────────────────────────────────────────────
function LeadsCRM({ leads, setLeads }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", email: "", website: "", industry: "", source: "LinkedIn", status: "New", score: 50, notes: "", value: 0 });

  const statuses = ["All", "New", "Contacted", "Follow Up", "Interested", "Meeting Booked", "Proposal Sent", "Won", "Lost"];

  const filtered = leads.filter(l =>
    (filter === "All" || l.status === filter) &&
    (search === "" || l.name.toLowerCase().includes(search.toLowerCase()) || l.company.toLowerCase().includes(search.toLowerCase()))
  );

  const scoreColor = s => s >= 80 ? GREEN : s >= 60 ? AMBER : RED;

  const addLead = () => {
    const newLead = { ...form, id: Date.now(), dateAdded: new Date().toISOString().split("T")[0], lastContact: new Date().toISOString().split("T")[0] };
    setLeads(prev => [newLead, ...prev]);
    setShowAdd(false);
    setForm({ name: "", company: "", email: "", website: "", industry: "", source: "LinkedIn", status: "New", score: 50, notes: "", value: 0 });
  };

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Leads CRM</h2>
        <button onClick={() => setShowAdd(true)} style={{ background: ACCENT, color: "#000", border: "none", borderRadius: 8, padding: "8px 16px", fontWeight: 600, cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
          + Add Lead
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search leads..." style={{ background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "7px 12px", color: TEXT, fontSize: 13, fontFamily: "inherit", outline: "none", flex: 1, minWidth: 160 }} />
        {statuses.map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{ background: filter === s ? "rgba(0,229,160,0.12)" : SURFACE2, border: `1px solid ${filter === s ? "rgba(0,229,160,0.3)" : BORDER}`, color: filter === s ? ACCENT : MUTED, padding: "6px 12px", borderRadius: 20, fontSize: 12, cursor: "pointer", fontFamily: "inherit", fontWeight: filter === s ? 600 : 400 }}>
            {s}
          </button>
        ))}
      </div>

      {/* Table */}
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${BORDER}` }}>
                {["Lead", "Company", "Status", "Score", "Value", "Last Contact"].map(h => (
                  <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, color: MUTED, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8, whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(l => (
                <tr key={l.id} onClick={() => setSelected(l)} style={{ borderBottom: `1px solid ${BORDER}`, cursor: "pointer", transition: "background 0.15s", background: selected?.id === l.id ? "rgba(0,229,160,0.04)" : "transparent" }}>
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 30, height: 30, borderRadius: "50%", background: `linear-gradient(135deg, ${ACCENT2}55, ${ACCENT}33)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600 }}>
                        {l.name[0]}
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>{l.name}</div>
                        <div style={{ fontSize: 11, color: MUTED }}>{l.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "12px 16px", fontSize: 13, color: MUTED }}>{l.company}</td>
                  <td style={{ padding: "12px 16px" }}><StatusBadge status={l.status} /></td>
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: scoreColor(l.score) }}>{l.score}</span>
                      <div style={{ flex: 1, width: 50 }}><ProgressBar value={l.score} max={100} color={scoreColor(l.score)} height={4} /></div>
                    </div>
                  </td>
                  <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 600, color: ACCENT }}>${l.value}</td>
                  <td style={{ padding: "12px 16px", fontSize: 12, color: MUTED }}>{l.lastContact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Lead Detail Panel */}
      {selected && (
        <Card style={{ border: `1px solid rgba(0,229,160,0.2)` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg, ${ACCENT2}, ${ACCENT})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 700, color: "#000" }}>
                {selected.name[0]}
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>{selected.name}</div>
                <div style={{ fontSize: 13, color: MUTED }}>{selected.company} · {selected.industry}</div>
              </div>
            </div>
            <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: MUTED, cursor: "pointer", fontSize: 18 }}>✕</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 16 }}>
            {[
              { label: "Email", value: selected.email },
              { label: "Website", value: selected.website },
              { label: "Source", value: selected.source },
              { label: "Status", value: <StatusBadge status={selected.status} /> },
              { label: "Lead Score", value: <span style={{ color: scoreColor(selected.score), fontWeight: 700 }}>{selected.score}/100</span> },
              { label: "Pipeline Value", value: <span style={{ color: ACCENT, fontWeight: 700 }}>${selected.value}</span> },
            ].map(f => (
              <div key={f.label} style={{ background: SURFACE2, borderRadius: 8, padding: "10px 12px" }}>
                <div style={{ fontSize: 11, color: MUTED, marginBottom: 4 }}>{f.label}</div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{f.value}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, background: SURFACE2, borderRadius: 8, padding: "10px 12px" }}>
            <div style={{ fontSize: 11, color: MUTED, marginBottom: 4 }}>Notes</div>
            <div style={{ fontSize: 13 }}>{selected.notes || "No notes."}</div>
          </div>
        </Card>
      )}

      {/* Add Lead Modal */}
      {showAdd && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 14, padding: "1.5rem", width: 440, maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <div style={{ fontSize: 16, fontWeight: 700 }}>Add New Lead</div>
              <button onClick={() => setShowAdd(false)} style={{ background: "none", border: "none", color: MUTED, cursor: "pointer", fontSize: 18 }}>✕</button>
            </div>
            {[
              { key: "name", label: "Name", type: "text" },
              { key: "company", label: "Company", type: "text" },
              { key: "email", label: "Email", type: "email" },
              { key: "website", label: "Website", type: "text" },
              { key: "industry", label: "Industry", type: "text" },
              { key: "value", label: "Estimated Value ($)", type: "number" },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 12, color: MUTED, marginBottom: 4 }}>{f.label}</div>
                <input type={f.type} value={form[f.key]} onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                  style={{ width: "100%", background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "8px 12px", color: TEXT, fontSize: 13, fontFamily: "inherit", outline: "none" }} />
              </div>
            ))}
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 12, color: MUTED, marginBottom: 4 }}>Notes</div>
              <textarea value={form.notes} onChange={e => setForm(prev => ({ ...prev, notes: e.target.value }))} rows={3}
                style={{ width: "100%", background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "8px 12px", color: TEXT, fontSize: 13, fontFamily: "inherit", outline: "none", resize: "none" }} />
            </div>
            <button onClick={addLead} style={{ width: "100%", background: ACCENT, color: "#000", border: "none", borderRadius: 8, padding: "10px", fontWeight: 700, cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>
              Add Lead ↗
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── OUTREACH CENTER ─────────────────────────────────────────────────────────
function OutreachCenter() {
  const [tab, setTab] = useState("cold-email");
  const [context, setContext] = useState({ storeName: "", storeUrl: "", issue: "", service: "" });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const tabs = [
    { id: "cold-email", label: "Cold Email" },
    { id: "followup", label: "Follow-Up" },
    { id: "dm", label: "DM Script" },
    { id: "proposal", label: "Proposal" },
    { id: "audit", label: "Audit Script" },
  ];

  const generate = async () => {
    if (loading) return;
    setLoading(true);
    setOutput("");

    const prompts = {
      "cold-email": `Write a highly personalized cold email for a Shopify freelancer named Dani. Target: ${context.storeName} (${context.storeUrl}). Issue noticed: ${context.issue || "poor design/CRO"}. Service: ${context.service || "Shopify redesign"}. 
Rules: Short (5-7 lines), human, no salesy language. Start with a specific observation about their store. End with a soft CTA. Subject line included. Roman Urdu notes at end if needed.`,
      "followup": `Write a follow-up email for Dani (Shopify freelancer). Following up with: ${context.storeName}. Context: ${context.issue || "sent proposal 3 days ago"}. Keep it short, not pushy. Add value in the follow-up.`,
      "dm": `Write a LinkedIn/Instagram DM script for Dani targeting ${context.storeName}. Keep under 3 lines. Personal, not spammy. ${context.issue || "Offer Shopify improvement"}`,
      "proposal": `Write a professional Shopify project proposal for Dani. Client: ${context.storeName}. Project: ${context.service || "Shopify store redesign"}. Issue to solve: ${context.issue || "improve conversions and design"}. Include: Problem, Solution, Deliverables (3-4), Timeline, Price range. Professional but warm tone.`,
      "audit": `Write a Loom video audit script for Dani to record for ${context.storeName}'s Shopify store. Issues: ${context.issue || "design and CRO problems"}. Script should: intro (30s), show 3-4 specific issues with solutions, end with soft pitch. Conversational tone.`,
    };

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompts[tab] }],
        }),
      });
      const data = await res.json();
      setOutput(data.content?.[0]?.text || "Error generating content.");
    } catch { setOutput("API error — try again."); }
    setLoading(false);
  };

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <h2 style={{ fontSize: 20, fontWeight: 700 }}>Outreach Center</h2>

      <div style={{ display: "flex", gap: 6 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => { setTab(t.id); setOutput(""); }} style={{ background: tab === t.id ? "rgba(0,229,160,0.12)" : SURFACE2, border: `1px solid ${tab === t.id ? "rgba(0,229,160,0.3)" : BORDER}`, color: tab === t.id ? ACCENT : MUTED, padding: "7px 14px", borderRadius: 8, fontSize: 12, cursor: "pointer", fontFamily: "inherit", fontWeight: tab === t.id ? 600 : 400 }}>
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "1rem" }}>
        <Card>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: MUTED }}>Context</div>
          {[
            { key: "storeName", label: "Store / Client Name", placeholder: "TrendMart" },
            { key: "storeUrl", label: "Store URL", placeholder: "trendmart.pk" },
            { key: "issue", label: "Problem / Issue Noticed", placeholder: "Slow homepage, bad mobile design" },
            { key: "service", label: "Service You're Offering", placeholder: "Shopify redesign + CRO" },
          ].map(f => (
            <div key={f.key} style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 11, color: MUTED, marginBottom: 4 }}>{f.label}</div>
              <input value={context[f.key]} onChange={e => setContext(prev => ({ ...prev, [f.key]: e.target.value }))} placeholder={f.placeholder}
                style={{ width: "100%", background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "7px 10px", color: TEXT, fontSize: 12, fontFamily: "inherit", outline: "none" }} />
            </div>
          ))}
          <button onClick={generate} disabled={loading} style={{ width: "100%", background: loading ? SURFACE3 : ACCENT, color: loading ? MUTED : "#000", border: "none", borderRadius: 8, padding: "9px", fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", fontSize: 13, fontFamily: "inherit", marginTop: 4 }}>
            {loading ? "Generating..." : "Generate ↗"}
          </button>
        </Card>

        <Card style={{ background: SURFACE2 }}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: MUTED }}>Generated Output</div>
          {output ? (
            <div>
              <pre style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12.5, lineHeight: 1.7, color: TEXT, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{output}</pre>
              <button onClick={() => navigator.clipboard.writeText(output)} style={{ marginTop: 12, background: SURFACE3, border: `1px solid ${BORDER}`, color: MUTED, padding: "6px 12px", borderRadius: 6, fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>
                Copy ↗
              </button>
            </div>
          ) : (
            <div style={{ color: MUTED, fontSize: 13, padding: "2rem 0", textAlign: "center" }}>
              {loading ? <span className="typing">Likh raha hoon</span> : "Context fill karo aur Generate dabao"}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

// ─── TASK MANAGER ────────────────────────────────────────────────────────────
function TaskManager({ tasks, setTasks }) {
  const [filter, setFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title: "", category: "Outreach", priority: "High", time: 30, deadline: "", revenue: false });

  const cats = ["All", "Sales", "Outreach", "Client Work", "Content", "Learning", "Admin"];
  const priorities = ["Critical", "High", "Medium", "Low"];

  const filtered = tasks.filter(t => filter === "All" || t.category === filter);

  const toggle = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === "Done" ? "Pending" : "Done" } : t));

  const addTask = () => {
    setTasks(prev => [{ ...form, id: Date.now(), status: "Pending" }, ...prev]);
    setShowAdd(false);
    setForm({ title: "", category: "Outreach", priority: "High", time: 30, deadline: "", revenue: false });
  };

  const byPriority = ["Critical", "High", "Medium", "Low"];
  const sortedFiltered = [...filtered].sort((a, b) => byPriority.indexOf(a.priority) - byPriority.indexOf(b.priority));

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Task Manager</h2>
        <button onClick={() => setShowAdd(true)} style={{ background: ACCENT, color: "#000", border: "none", borderRadius: 8, padding: "8px 16px", fontWeight: 600, cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
          + New Task
        </button>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {cats.map(c => (
          <button key={c} onClick={() => setFilter(c)} style={{ background: filter === c ? "rgba(0,229,160,0.12)" : SURFACE2, border: `1px solid ${filter === c ? "rgba(0,229,160,0.3)" : BORDER}`, color: filter === c ? ACCENT : MUTED, padding: "6px 12px", borderRadius: 20, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>
            {c}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {sortedFiltered.map(t => (
          <div key={t.id} className="slide-in" style={{ background: t.status === "Done" ? "rgba(255,255,255,0.02)" : SURFACE, border: `1px solid ${t.status === "Done" ? "rgba(255,255,255,0.04)" : BORDER}`, borderRadius: 10, padding: "10px 14px", display: "flex", alignItems: "center", gap: 12, opacity: t.status === "Done" ? 0.5 : 1, transition: "all 0.2s" }}>
            <button onClick={() => toggle(t.id)} style={{ width: 18, height: 18, borderRadius: 5, border: `1.5px solid ${t.status === "Done" ? ACCENT : MUTED}`, background: t.status === "Done" ? ACCENT : "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.2s" }}>
              {t.status === "Done" && <span style={{ fontSize: 10, color: "#000" }}>✓</span>}
            </button>
            <PriorityDot priority={t.priority} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, textDecoration: t.status === "Done" ? "line-through" : "none" }}>{t.title}</div>
              <div style={{ fontSize: 11, color: MUTED, marginTop: 2, display: "flex", gap: 8 }}>
                <span>{t.category}</span>
                <span>·</span>
                <span>{t.time}min</span>
                {t.deadline && <><span>·</span><span>{t.deadline}</span></>}
                {t.revenue && <><span>·</span><span style={{ color: GREEN }}>💰 Revenue</span></>}
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <StatusBadge status={t.status === "Done" ? "Done" : t.status} />
              <span style={{ fontSize: 11, background: "rgba(255,184,0,0.1)", color: AMBER, padding: "2px 8px", borderRadius: 10, fontWeight: 500 }}>{t.priority}</span>
            </div>
          </div>
        ))}
      </div>

      {showAdd && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 14, padding: "1.5rem", width: 400 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <div style={{ fontSize: 16, fontWeight: 700 }}>Add Task</div>
              <button onClick={() => setShowAdd(false)} style={{ background: "none", border: "none", color: MUTED, cursor: "pointer", fontSize: 18 }}>✕</button>
            </div>
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 12, color: MUTED, marginBottom: 4 }}>Task Title</div>
              <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                style={{ width: "100%", background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "8px 12px", color: TEXT, fontSize: 13, fontFamily: "inherit", outline: "none" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
              {[
                { key: "category", label: "Category", options: ["Sales", "Outreach", "Client Work", "Content", "Learning", "Admin"] },
                { key: "priority", label: "Priority", options: priorities },
              ].map(f => (
                <div key={f.key}>
                  <div style={{ fontSize: 12, color: MUTED, marginBottom: 4 }}>{f.label}</div>
                  <select value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    style={{ width: "100%", background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "7px 10px", color: TEXT, fontSize: 12, fontFamily: "inherit", outline: "none" }}>
                    {f.options.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 12, color: MUTED, marginBottom: 4 }}>Time (min)</div>
                <input type="number" value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))}
                  style={{ width: "100%", background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "7px 10px", color: TEXT, fontSize: 12, fontFamily: "inherit", outline: "none" }} />
              </div>
              <div>
                <div style={{ fontSize: 12, color: MUTED, marginBottom: 4 }}>Deadline</div>
                <input type="date" value={form.deadline} onChange={e => setForm(p => ({ ...p, deadline: e.target.value }))}
                  style={{ width: "100%", background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "7px 10px", color: TEXT, fontSize: 12, fontFamily: "inherit", outline: "none" }} />
              </div>
            </div>
            <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14, cursor: "pointer", fontSize: 13 }}>
              <input type="checkbox" checked={form.revenue} onChange={e => setForm(p => ({ ...p, revenue: e.target.checked }))} /> Revenue generating task?
            </label>
            <button onClick={addTask} style={{ width: "100%", background: ACCENT, color: "#000", border: "none", borderRadius: 8, padding: "10px", fontWeight: 700, cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
              Add Task
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── REVENUE CENTER ───────────────────────────────────────────────────────────
function RevenueCenter({ revenue, setRevenue }) {
  const totalPipeline = revenue.pipeline.reduce((s, p) => s + p.amount, 0);
  const weightedPipeline = revenue.pipeline.reduce((s, p) => s + (p.amount * p.probability / 100), 0);
  const remaining = revenue.goal - revenue.current;
  const forecast = revenue.current + weightedPipeline;

  const months = [
    { month: "Mar", rev: 180 }, { month: "Apr", rev: 0 }, { month: "May", rev: 250 }, { month: "Jun", rev: revenue.current },
  ];
  const maxRev = 1000;

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <h2 style={{ fontSize: 20, fontWeight: 700 }}>Revenue Center</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12 }}>
        <MetricCard label="Monthly Goal" value={`$${revenue.goal}`} color={TEXT} />
        <MetricCard label="Revenue Earned" value={`$${revenue.current}`} color={GREEN} />
        <MetricCard label="Remaining" value={`$${remaining}`} color={remaining > 500 ? RED : AMBER} />
        <MetricCard label="Pipeline (Weighted)" value={`$${Math.round(weightedPipeline)}`} color="#60A5FA" />
        <MetricCard label="Forecast" value={`$${Math.round(forecast)}`} color={forecast >= 1000 ? GREEN : AMBER} sub={forecast >= 1000 ? "Goal achievable!" : "Below target"} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        {/* Mini Bar Chart */}
        <Card>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Monthly Revenue</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 100 }}>
            {months.map(m => (
              <div key={m.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ fontSize: 10, color: MUTED }}>${m.rev}</div>
                <div style={{ width: "100%", background: m.month === "Jun" ? ACCENT : SURFACE3, borderRadius: "4px 4px 0 0", height: `${Math.max(4, (m.rev / maxRev) * 80)}px`, transition: "height 0.5s ease" }} />
                <div style={{ fontSize: 11, color: MUTED }}>{m.month}</div>
              </div>
            ))}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div style={{ fontSize: 10, color: ACCENT }}>Goal</div>
              <div style={{ width: "100%", background: "rgba(0,229,160,0.15)", border: `1px dashed rgba(0,229,160,0.4)`, borderRadius: "4px 4px 0 0", height: "80px" }} />
              <div style={{ fontSize: 11, color: ACCENT }}>$1k</div>
            </div>
          </div>
        </Card>

        {/* Pipeline */}
        <Card>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Sales Pipeline</div>
          {revenue.pipeline.map((p, i) => (
            <div key={i} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 12 }}>{p.name}</span>
                <span style={{ fontSize: 12, color: ACCENT, fontWeight: 600 }}>${p.amount} · {p.probability}%</span>
              </div>
              <ProgressBar value={p.probability} max={100} color={p.probability >= 60 ? GREEN : AMBER} height={5} />
            </div>
          ))}
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${BORDER}`, display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span style={{ color: MUTED }}>Total Pipeline</span>
            <span style={{ fontWeight: 700 }}>${totalPipeline}</span>
          </div>
        </Card>
      </div>

      {/* Client Revenue */}
      <Card>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Client Revenue — June 2025</div>
        {revenue.clients.map((c, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${BORDER}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: `linear-gradient(135deg, ${ACCENT2}55, ${ACCENT}33)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>{c.name[0]}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</div>
                <div style={{ fontSize: 11, color: MUTED }}>{c.date}</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: GREEN }}>${c.amount}</span>
              <StatusBadge status={c.status} />
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

// ─── CONTENT STUDIO ───────────────────────────────────────────────────────────
function ContentStudio() {
  const [platform, setPlatform] = useState("LinkedIn");
  const [type, setType] = useState("authority");
  const [topic, setTopic] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const platforms = ["LinkedIn", "Instagram", "X (Twitter)"];
  const types = [
    { id: "authority", label: "Authority Post" },
    { id: "tip", label: "Shopify Tip" },
    { id: "case-study", label: "Case Study" },
    { id: "audit", label: "Audit Post" },
    { id: "story", label: "Story Post" },
  ];

  const generate = async () => {
    if (loading) return;
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 800,
          messages: [{
            role: "user",
            content: `Write a ${type} ${platform} post for Dani, a Shopify freelancer/designer from Pakistan. Topic: ${topic || "Shopify design mistakes that kill conversions"}. 
Platform: ${platform}. Type: ${type}. 
Formula: Problem → Mistake → Solution → Result. 
Goal: Build authority, attract Shopify store owners. 
Keep it authentic, not generic. Use simple English. ${platform === "LinkedIn" ? "Max 200 words, use line breaks for readability." : platform === "X (Twitter)" ? "Max 280 characters." : "Use emojis sparingly, hashtags at end."}`
          }],
        }),
      });
      const data = await res.json();
      setOutput(data.content?.[0]?.text || "Error.");
    } catch { setOutput("API error."); }
    setLoading(false);
  };

  const calendar = [
    { day: "Mon", type: "Tip", platform: "LinkedIn", topic: "Shopify CRO mistake #1" },
    { day: "Wed", type: "Case Study", platform: "Instagram", topic: "LuxeCloset transformation" },
    { day: "Fri", type: "Authority", platform: "LinkedIn", topic: "What clients really pay for" },
    { day: "Sun", type: "Story", platform: "X", topic: "Journey update" },
  ];

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <h2 style={{ fontSize: 20, fontWeight: 700 }}>Content Studio</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "1rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <Card>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: MUTED }}>Generate Content</div>
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 11, color: MUTED, marginBottom: 4 }}>Platform</div>
              <div style={{ display: "flex", gap: 6 }}>
                {platforms.map(p => (
                  <button key={p} onClick={() => setPlatform(p)} style={{ flex: 1, background: platform === p ? "rgba(0,229,160,0.12)" : SURFACE2, border: `1px solid ${platform === p ? "rgba(0,229,160,0.3)" : BORDER}`, color: platform === p ? ACCENT : MUTED, padding: "6px", borderRadius: 8, fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 11, color: MUTED, marginBottom: 4 }}>Content Type</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {types.map(t => (
                  <button key={t.id} onClick={() => setType(t.id)} style={{ background: type === t.id ? "rgba(0,229,160,0.08)" : "none", border: `1px solid ${type === t.id ? "rgba(0,229,160,0.2)" : "transparent"}`, color: type === t.id ? ACCENT : MUTED, padding: "6px 10px", borderRadius: 6, fontSize: 12, cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 11, color: MUTED, marginBottom: 4 }}>Topic (optional)</div>
              <input value={topic} onChange={e => setTopic(e.target.value)} placeholder="Leave blank for AI to pick"
                style={{ width: "100%", background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "7px 10px", color: TEXT, fontSize: 12, fontFamily: "inherit", outline: "none" }} />
            </div>
            <button onClick={generate} disabled={loading} style={{ width: "100%", background: loading ? SURFACE3 : ACCENT, color: loading ? MUTED : "#000", border: "none", borderRadius: 8, padding: "9px", fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", fontSize: 13, fontFamily: "inherit" }}>
              {loading ? "Writing..." : "Generate ↗"}
            </button>
          </Card>

          {/* Content Calendar */}
          <Card>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>This Week's Calendar</div>
            {calendar.map((c, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderBottom: i < calendar.length - 1 ? `1px solid ${BORDER}` : "none" }}>
                <div style={{ width: 32, height: 32, borderRadius: 6, background: SURFACE3, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: ACCENT }}>{c.day}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500 }}>{c.topic}</div>
                  <div style={{ fontSize: 11, color: MUTED }}>{c.type} · {c.platform}</div>
                </div>
              </div>
            ))}
          </Card>
        </div>

        <Card style={{ background: SURFACE2 }}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: MUTED }}>Generated Post</div>
          {output ? (
            <div>
              <pre style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, lineHeight: 1.7, color: TEXT, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{output}</pre>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <button onClick={() => navigator.clipboard.writeText(output)} style={{ background: SURFACE3, border: `1px solid ${BORDER}`, color: MUTED, padding: "6px 12px", borderRadius: 6, fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>Copy</button>
              </div>
            </div>
          ) : (
            <div style={{ color: MUTED, fontSize: 13, padding: "2rem 0", textAlign: "center" }}>
              {loading ? <span className="typing">Likh raha hoon</span> : "Platform aur type chunno, phir generate dabao"}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

// ─── LEARNING HUB ─────────────────────────────────────────────────────────────
function LearningHub() {
  const [skillsList, setSkillsList] = useState(skills);

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <h2 style={{ fontSize: 20, fontWeight: 700 }}>Learning Hub</h2>
      <div style={{ background: "rgba(255,184,0,0.08)", border: `1px solid rgba(255,184,0,0.2)`, borderRadius: 10, padding: "10px 14px", fontSize: 13, color: AMBER }}>
        ⚠️ Learning sirf tab karo jab revenue tasks done ho jayen. Priority: Client Acquisition → Content → Learning
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        {/* Skills Progress */}
        <Card>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Skill Progress</div>
          {skillsList.map((s, i) => (
            <div key={i} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{s.name}</span>
                <span style={{ fontSize: 12, color: MUTED }}>{s.level}% → <span style={{ color: ACCENT }}>{s.target}%</span></span>
              </div>
              <div style={{ position: "relative" }}>
                <ProgressBar value={s.target} max={100} color="rgba(0,229,160,0.15)" height={8} />
                <div style={{ position: "absolute", top: 0, left: 0, right: 0 }}>
                  <ProgressBar value={s.level} max={100} color={ACCENT} height={8} />
                </div>
              </div>
              <div style={{ fontSize: 11, color: MUTED, marginTop: 2 }}>{s.sessions} sessions completed</div>
            </div>
          ))}
        </Card>

        {/* Today's Learning */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <Card>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>Today's Learning Tasks</div>
            {[
              { task: "Watch Shopify 2.0 sections tutorial (30 min)", done: false, focus: "Shopify Design" },
              { task: "Practice: rebuild product page section", done: false, focus: "Implementation" },
              { task: "Read 1 CRO case study", done: true, focus: "Shopify CRO" },
            ].map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 10, padding: "7px 0", borderBottom: i < 2 ? `1px solid ${BORDER}` : "none", opacity: t.done ? 0.5 : 1 }}>
                <div style={{ width: 14, height: 14, borderRadius: 3, border: `1.5px solid ${t.done ? ACCENT : MUTED}`, background: t.done ? ACCENT : "none", flexShrink: 0, marginTop: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {t.done && <span style={{ fontSize: 8, color: "#000" }}>✓</span>}
                </div>
                <div>
                  <div style={{ fontSize: 12, textDecoration: t.done ? "line-through" : "none" }}>{t.task}</div>
                  <div style={{ fontSize: 11, color: MUTED }}>{t.focus}</div>
                </div>
              </div>
            ))}
          </Card>

          <Card>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>Focus Areas</div>
            {[
              { area: "Shopify Design", rule: "70% practice, 30% theory", priority: 1 },
              { area: "Shopify CRO", rule: "1 store audit/week", priority: 2 },
              { area: "Sales & Proposals", rule: "Write 1 proposal/day", priority: 3 },
            ].map((f, i) => (
              <div key={i} style={{ display: "flex", gap: 10, padding: "7px 0", borderBottom: i < 2 ? `1px solid ${BORDER}` : "none" }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: `rgba(0,229,160,0.1)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: ACCENT, flexShrink: 0 }}>{f.priority}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{f.area}</div>
                  <div style={{ fontSize: 11, color: MUTED }}>{f.rule}</div>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

// ─── SOP VAULT ───────────────────────────────────────────────────────────────
function SOPVault() {
  const [selected, setSelected] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [newSOP, setNewSOP] = useState("");
  const [prompt, setPrompt] = useState("");

  const generateSOP = async () => {
    if (generating || !prompt) return;
    setGenerating(true);
    setNewSOP("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 800,
          messages: [{
            role: "user",
            content: `Create a clear, actionable SOP (Standard Operating Procedure) for a Shopify freelancer named Dani for: ${prompt}. Format: numbered steps, each step specific and actionable. Keep it practical. Max 8 steps.`
          }],
        }),
      });
      const data = await res.json();
      setNewSOP(data.content?.[0]?.text || "Error.");
    } catch { setNewSOP("API error."); }
    setGenerating(false);
  };

  const catColors = { Outreach: "#60A5FA", Sales: GREEN, Client: AMBER, Delivery: "#A78BFA" };

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <h2 style={{ fontSize: 20, fontWeight: 700 }}>SOP Vault</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "1rem" }}>
        {/* SOP List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {SOPs.map(s => (
            <Card key={s.id} onClick={() => setSelected(s)} style={{ cursor: "pointer", border: `1px solid ${selected?.id === s.id ? "rgba(0,229,160,0.3)" : BORDER}`, background: selected?.id === s.id ? "rgba(0,229,160,0.04)" : SURFACE }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: catColors[s.category] || MUTED, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{s.title}</div>
                  <div style={{ fontSize: 11, color: MUTED, marginTop: 2 }}>{s.steps.length} steps · Updated {s.lastUpdated}</div>
                </div>
              </div>
            </Card>
          ))}

          {/* Generate New SOP */}
          <Card style={{ border: `1px dashed rgba(0,229,160,0.2)` }}>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8, color: MUTED }}>Generate New SOP</div>
            <input value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="e.g. Client revision handling..."
              style={{ width: "100%", background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "7px 10px", color: TEXT, fontSize: 12, fontFamily: "inherit", outline: "none", marginBottom: 8 }} />
            <button onClick={generateSOP} disabled={generating} style={{ width: "100%", background: generating ? SURFACE3 : "rgba(0,229,160,0.12)", border: `1px solid rgba(0,229,160,0.2)`, color: generating ? MUTED : ACCENT, borderRadius: 8, padding: "8px", fontWeight: 600, cursor: generating ? "not-allowed" : "pointer", fontSize: 12, fontFamily: "inherit" }}>
              {generating ? "Generating..." : "Generate SOP ↗"}
            </button>
          </Card>
        </div>

        {/* SOP Detail */}
        <Card style={{ background: SURFACE2 }}>
          {newSOP ? (
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: ACCENT }}>Generated SOP</div>
              <pre style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12.5, lineHeight: 1.7, color: TEXT, whiteSpace: "pre-wrap" }}>{newSOP}</pre>
              <button onClick={() => setNewSOP("")} style={{ marginTop: 12, background: SURFACE3, border: `1px solid ${BORDER}`, color: MUTED, padding: "6px 12px", borderRadius: 6, fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>Clear</button>
            </div>
          ) : selected ? (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: catColors[selected.category] || MUTED }} />
                <div style={{ fontSize: 15, fontWeight: 700 }}>{selected.title}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {selected.steps.map((step, i) => (
                  <div key={i} style={{ display: "flex", gap: 10 }}>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(0,229,160,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: ACCENT, flexShrink: 0 }}>{i + 1}</div>
                    <div style={{ fontSize: 13, lineHeight: 1.6, paddingTop: 2 }}>{step}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ color: MUTED, fontSize: 13, padding: "3rem 0", textAlign: "center" }}>
              Select an SOP to view, or generate a new one
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [leads, setLeads] = useState(initialLeads);
  const [tasks, setTasks] = useState(initialTasks);
  const [revenue, setRevenue] = useState(initialRevenue);
  const [collapsed, setCollapsed] = useState(false);

  const renderPage = () => {
    switch (page) {
      case "dashboard": return <Dashboard revenue={revenue} leads={leads} tasks={tasks} />;
      case "ai-coo": return <AICoo />;
      case "leads": return <LeadsCRM leads={leads} setLeads={setLeads} />;
      case "outreach": return <OutreachCenter />;
      case "tasks": return <TaskManager tasks={tasks} setTasks={setTasks} />;
      case "revenue": return <RevenueCenter revenue={revenue} setRevenue={setRevenue} />;
      case "content": return <ContentStudio />;
      case "learning": return <LearningHub />;
      case "sop": return <SOPVault />;
      default: return <Dashboard revenue={revenue} leads={leads} tasks={tasks} />;
    }
  };

  const completedTasks = tasks.filter(t => t.status === "Done").length;
  const totalTasks = tasks.length;

  return (
    <>
      <style>{css}</style>
      <div style={{ display: "flex", minHeight: "100vh", background: BG, fontFamily: "'Space Grotesk', sans-serif" }}>
        {/* Sidebar */}
        <div style={{ width: collapsed ? 60 : 220, flexShrink: 0, background: SURFACE, borderRight: `1px solid ${BORDER}`, display: "flex", flexDirection: "column", padding: "1rem 0", transition: "width 0.2s ease", overflow: "hidden" }}>
          {/* Logo */}
          <div style={{ padding: "0 16px 1rem", borderBottom: `1px solid ${BORDER}`, marginBottom: "0.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${ACCENT2}, ${ACCENT})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, color: "#000", flexShrink: 0 }}>D</div>
              {!collapsed && (
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: -0.3 }}>Dani AI OS</div>
                  <div style={{ fontSize: 10, color: ACCENT, letterSpacing: 0.5 }}>v2.0</div>
                </div>
              )}
            </div>
          </div>

          {/* Nav */}
          {NAV_ITEMS.map(item => (
            <button key={item.id} onClick={() => setPage(item.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 16px", background: page === item.id ? "rgba(0,229,160,0.08)" : "none", border: "none", borderLeft: `2px solid ${page === item.id ? ACCENT : "transparent"}`, color: page === item.id ? ACCENT : MUTED, cursor: "pointer", fontSize: 13, fontWeight: page === item.id ? 600 : 400, textAlign: "left", transition: "all 0.15s", fontFamily: "inherit", whiteSpace: "nowrap", overflow: "hidden", width: "100%" }}>
              <span style={{ fontSize: 14, flexShrink: 0 }}>{item.icon}</span>
              {!collapsed && item.label}
            </button>
          ))}

          <div style={{ flex: 1 }} />

          {/* Progress */}
          {!collapsed && (
            <div style={{ padding: "0 16px 1rem", borderTop: `1px solid ${BORDER}`, paddingTop: "1rem" }}>
              <div style={{ fontSize: 11, color: MUTED, marginBottom: 6 }}>Today's Progress</div>
              <ProgressBar value={completedTasks} max={totalTasks} color={ACCENT} height={4} />
              <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>{completedTasks}/{totalTasks} tasks done</div>
            </div>
          )}

          <button onClick={() => setCollapsed(!collapsed)} style={{ margin: "0 16px", background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 6, padding: "6px", color: MUTED, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
            {collapsed ? "→" : "← Collapse"}
          </button>
        </div>

        {/* Main */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Topbar */}
          <div style={{ height: 52, borderBottom: `1px solid ${BORDER}`, display: "flex", alignItems: "center", padding: "0 1.5rem", gap: 12, flexShrink: 0 }}>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{NAV_ITEMS.find(n => n.id === page)?.label}</span>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ background: "rgba(255,71,87,0.1)", border: "1px solid rgba(255,71,87,0.2)", borderRadius: 6, padding: "4px 10px", fontSize: 11, color: RED, fontWeight: 600 }}>
                ${revenue.goal - revenue.current} to goal
              </div>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: `linear-gradient(135deg, ${ACCENT2}, ${ACCENT})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#000", cursor: "pointer" }}>
                D
              </div>
            </div>
          </div>

          {/* Content */}
          <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem" }}>
            {renderPage()}
          </div>
        </div>
      </div>
    </>
  );
}
