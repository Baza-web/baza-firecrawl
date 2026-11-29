const brands = ["Baza Boutique", "Silver Boutique", "Ceylon Gem Boutique", "Maison Dor"];
const metrics = [
  { label: "Research opportunities", value: "—", note: "Connect research engine" },
  { label: "Pages reviewed", value: "—", note: "No crawl data yet" },
  { label: "Drafts awaiting approval", value: "0", note: "Human review enabled" },
  { label: "Published this month", value: "0", note: "Publishing is disabled" }
];
const workflow = [
  ["01", "Discover", "Find search opportunities, questions and competitor topics."],
  ["02", "Research", "Collect source pages with crawl history and provenance."],
  ["03", "Create", "Turn approved research into brand-aware content and video briefs."],
  ["04", "Review", "Check facts, originality, brand voice and SEO before approval."],
  ["05", "Publish", "Queue approved content for connected channels."]
];

export default function Home() {
  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">B</span><span>BAZA <small>AUTOMATION</small></span></div>
      <div className="workspace-label">WORKSPACE</div>
      <button className="workspace">✦ &nbsp; Baza Group <span>⌄</span></button>
      <nav>
        {["Overview", "Discovery", "Research library", "SEO planner", "Content studio", "Video studio", "Publishing queue", "Competitors", "Analytics", "Integrations"].map((item, i) =>
          <a className={i === 0 ? "active" : ""} href="#" key={item}><span>{["⌂","⌕","▤","⌁","✎","▶","◷","◎","▥","⧉"][i]}</span>{item}</a>)}
      </nav>
      <div className="sidebar-bottom"><div className="status-dot"/> Platform setup <small>Foundation stage</small></div>
    </aside>
    <section className="content">
      <header className="topbar"><div><div className="eyebrow">BAZA GROUP / WORKSPACE</div><h1>Good day. Let's grow organically.</h1><p>Your research and content operations, in one place.</p></div><div className="user-pill"><span className="avatar">B</span><span>Workspace owner</span></div></header>
      <div className="notice"><span className="notice-icon">✦</span><div><strong>Foundation workspace</strong><p>This is the first dashboard shell. Live research, AI providers and publishing integrations will appear as they are connected.</p></div><span className="badge">SETUP IN PROGRESS</span></div>
      <div className="section-heading"><div><h2>Workspace overview</h2><p>Live metrics will populate after the backend is connected.</p></div><button className="secondary" disabled>＋ New research run</button></div>
      <div className="metric-grid">{metrics.map(m=><article className="metric" key={m.label}><div>{m.label}</div><strong>{m.value}</strong><small>{m.note}</small></article>)}</div>
      <div className="grid-two">
        <article className="panel"><div className="panel-head"><div><h3>Automation workflow</h3><p>From opportunity discovery to approved publishing</p></div><span className="live-tag">PLANNED</span></div><div className="steps">{workflow.map(([n,t,d])=><div className="step" key={n}><span className="step-no">{n}</span><div><strong>{t}</strong><p>{d}</p></div><span className="step-state">Not connected</span></div>)}</div></article>
        <article className="panel"><div className="panel-head"><div><h3>Brand workspaces</h3><p>Separate voice, products and approval rules</p></div></div><div className="brand-list">{brands.map((b,i)=><div className="brand-row" key={b}><span className={"brand-dot dot-"+i}>{b[0]}</span><strong>{b}</strong><span>›</span></div>)}</div><div className="panel-foot">Brand-specific permissions and guidelines will be configured in settings.</div></article>
      </div>
      <div className="footer">BAZA AUTOMATION <span>Private workspace · Human approval required before publishing</span></div>
    </section>
  </main>;
}
