import { CaseStudyCard } from "@/components/CaseStudyCard";
import { caseStudies } from "@/data/case-studies";

const enterpriseExperience = [
  { company: "Live Nation Entertainment", title: "Global Analytics Platforms, Data Governance & AI Enablement", copy: "Global web and app analytics operations supporting teams across North America, EMEA, LATAM, and APAC. Work spans measurement governance, event architecture, data quality, privacy-aware analytics, and AI-enabled workflows. Builds and maintains pipelines in Dataform and Databricks, including data freshness fixes, backfills and retries, with changes managed in Git. Led 104 tracking-spec validation initiatives with engineering teams." },
  { company: "Honeywell", title: "Digital Analytics, Experimentation & Performance Measurement", copy: "Web analytics, GA/GTM implementation, campaign measurement, KPI development, dashboarding, A/B testing, and conversion optimization across corporate digital properties." },
  { company: "Strategic Education Inc.", title: "Marketing Analytics & Digital Performance", copy: "Marketing analytics across Adobe Analytics, Power BI, SEM, SEO, branded content, attribution, funnel analysis, and executive reporting." }
];

const solveAreas = [
  { title: "Data Reliability & Measurement Quality", copy: "I trace data quality and attribution discrepancies across analytics, ad platforms, CRM systems, Shopify, and reporting to restore governed, decision-ready measurement." },
  { title: "Disconnected Business & Marketing Signals", copy: "I connect verified conversion signals, customer behavior, attribution, and revenue so teams can evaluate paid media performance against trustworthy growth measurement." },
  { title: "Fragmented Analytics Platforms", copy: "I connect acquisition, event instrumentation, analytics, funnel performance, lifecycle, and reporting into one governed growth measurement system." },
  { title: "Manual Operations & AI Adoption", copy: "I build reusable AI Skills, MCP integrations, and governed workflows that reduce repetitive QA, investigation, reporting, and documentation work." }
];

const expertise = [
  { title: "Global Analytics Platforms & Governance", role: "Enterprise", items: ["Global web and app analytics operations", "Measurement standards, event architecture, and taxonomy", "Data access, consent management, and privacy controls", "Cross-platform quality assurance and reconciliation", "Stakeholder alignment across product, marketing, and engineering"] },
  { title: "AI Enablement & Automation", role: "Intelligent Operations", items: ["AI agents and reusable AI Skills", "MCP integrations and agentic workflows", "Analytics investigation, QA, monitoring, and reporting automation", "Governed data access and human-in-the-loop controls", "Claude Enterprise, Claude Code, and Databricks Genie"] },
  { title: "Measurement & Data Quality", role: "Trusted Data", items: ["GA4, GTM, and Adobe Analytics", "SQL validation across BigQuery and Databricks", "Attribution and conversion measurement", "Data quality investigation and reporting reliability", "Event instrumentation and analytics QA"] },
  { title: "Marketing Analytics & Growth", role: "Commercial Context", items: ["Paid media attribution and conversion tracking", "Meta Ads, Google Ads, and CAPI", "Shopify and ecommerce funnel analytics", "Experimentation and customer journey analysis", "Lifecycle measurement and revenue visibility"] }
];

const technologyStack = [
  ["Analytics Platforms & Instrumentation", "GA4 · Adobe Analytics · GTM · Event Taxonomy · Looker Studio"],
  ["Data, Quality & Observability", "BigQuery · Databricks · SQL · Dataform · Git · Validation Workflows"],
  ["Cloud, Privacy & Governance", "GCP · IAM · Consent Management · Secure Access"],
  ["Performance Marketing & Ecommerce", "Meta Ads · Meta Pixel · CAPI · Google Ads · Shopify"],
  ["AI & Automation", "Claude Enterprise · Claude Code · MCP · AI Skills · Databricks Genie · ChatGPT · Copilot · agentic workflows"]
];

const education = [
  ["The University of Texas at Austin", "Post Graduate Program Certificate · Artificial Intelligence & Machine Learning · 2025"],
  ["Emory University", "Master of Science · Genetics & Molecular Biology · 2020"],
  ["Barry University", "Master of Science · Biomedical Science · 2017"],
  ["Howard University", "Bachelor of Science · Biology · 2015"]
];

const certifications = [
  "CompTIA Security+",
  "Splunk Core Certified User",
  "Google Analytics 4",
  "BrightEdge SEO",
  "Microsoft Office Specialist: Excel Associate"
];

const siteUrl = "https://kalifashabazz.com";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kalifa Shabazz",
  jobTitle: "Analytics, AI Enablement & Data Governance",
  url: siteUrl,
  sameAs: ["https://www.linkedin.com/in/kalifashabazz/", "https://www.kmandcompany.com"],
  knowsAbout: ["Analytics", "Measurement", "Data Governance", "AI Enablement", "Marketing Analytics", "GA4", "BigQuery"]
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Kalifa Shabazz",
  url: siteUrl
};

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <section className="grid-lines border-b border-white/8"><div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10 lg:py-36"><div className="mb-7"><p className="text-sm font-bold uppercase tracking-[.16em] text-[#b8f36b] sm:text-base">Kalifa Shabazz</p><p className="mt-2 text-xs font-semibold uppercase tracking-[.14em] text-zinc-500 sm:text-sm">Global Analytics · AI Enablement · Data Governance</p></div><h1 className="text-balance max-w-6xl text-5xl font-semibold leading-[.98] tracking-[-.055em] sm:text-7xl lg:text-[6rem]">Enterprise Analytics · AI Automation · Data Governance</h1><p className="mt-9 max-w-4xl text-lg leading-8 text-zinc-300 sm:text-xl sm:leading-9">I help global organizations trust their data, automate analytics operations with AI, and make better business decisions.</p><p className="mt-5 max-w-4xl leading-7 text-zinc-400">Kalifa Shabazz is an analytics and AI governance professional who also builds growth and measurement systems for brands.</p><p className="mt-6 max-w-5xl text-sm font-semibold leading-7 text-zinc-500 sm:text-base">Global analytics at Live Nation · AI agents & automation · Data governance · Measurement</p><div className="mt-10 flex flex-wrap gap-3"><a href="#work" className="rounded-full bg-[#b8f36b] px-6 py-3 text-sm font-semibold text-[#0a0b0d] hover:brightness-110">See My Work</a><a href="#expertise" className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold hover:bg-white/5">View Skills</a><a href="#contact" className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold hover:bg-white/5">Contact Me</a></div></div></section>
      <section className="border-b border-white/8"><div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/8 px-6 lg:grid-cols-4 lg:px-10">{[["8", "AI agent skills built and published to Git, with human approval controls"],["~9x", "inflation caught from a SQL join error in AI-generated analysis, before it reached stakeholders"],["95%", "reduction in GA4 data discrepancies through validation"],["18+", "organizations supported across enterprise, agency and DTC"]].map(([value,label]) => <div key={value} className="min-h-40 px-5 py-8 first:pl-0 lg:min-h-48 lg:px-8 lg:py-10"><div className="text-3xl font-semibold tracking-[-.04em] sm:text-4xl">{value}</div><p className="mt-3 max-w-[16rem] text-sm leading-6 text-zinc-500">{label}</p></div>)}</div></section>
      <section id="enterprise" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24"><div className="mb-10 max-w-3xl"><p className="kicker mb-4">Enterprise Experience</p><h2 className="text-4xl font-semibold tracking-[-.045em] sm:text-5xl">Global enterprise experience.</h2></div><div className="grid gap-5 lg:grid-cols-3">{enterpriseExperience.map(item => <article key={item.company} className="panel rounded-3xl p-7 sm:p-8"><p className="text-sm font-semibold text-[#b8f36b]">{item.company}</p><h3 className="mt-5 text-2xl font-semibold tracking-[-.03em]">{item.title}</h3><p className="mt-5 leading-7 text-zinc-400">{item.copy}</p></article>)}</div></section>
      <section id="work" className="border-y border-white/8 bg-white/[.015]"><div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24"><div className="mb-10 max-w-4xl"><p className="kicker mb-4">Selected Work</p><h2 className="text-4xl font-semibold tracking-[-.045em] sm:text-5xl">Selected results and case studies.</h2><p className="mt-5 text-lg leading-8 text-zinc-400">Start with enterprise AI and analytics operations, then explore my measurement and growth work.</p></div><div className="mb-5 grid gap-5 lg:grid-cols-2">{caseStudies.slice(0,3).map(study => <CaseStudyCard key={study.slug} study={study} />)}</div><h3 className="mb-5 mt-12 text-xl font-semibold text-zinc-100">Marketing Measurement & Growth</h3><div className="grid gap-5 lg:grid-cols-2">{caseStudies.slice(3).map(study => <CaseStudyCard key={study.slug} study={study} />)}</div></div></section>
      <section id="expertise" className="border-y border-white/8 bg-white/[.015]"><div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24"><div className="mb-10 max-w-4xl"><p className="kicker mb-4">Expertise</p><h2 className="text-4xl font-semibold tracking-[-.045em] sm:text-5xl">What I bring to the team.</h2></div><div className="grid gap-5 lg:grid-cols-2">{expertise.map(group => <article key={group.title} className="panel rounded-3xl p-7 sm:p-8"><div className="flex items-center justify-between gap-5"><h3 className="text-2xl font-semibold tracking-[-.03em]">{group.title}</h3><span className="text-xs font-semibold uppercase tracking-[.14em] text-[#b8f36b]">{group.role}</span></div><ul className="mt-6 grid gap-3 text-zinc-400 sm:grid-cols-2">{group.items.map(item => <li key={item} className="border-t border-white/8 pt-3 leading-6">{item}</li>)}</ul></article>)}</div><div className="mt-5 grid gap-5 lg:grid-cols-2"><div className="rounded-3xl border border-[#b8f36b]/20 bg-[#b8f36b]/[.06] p-7 sm:p-8"><div className="flex items-center justify-between gap-5"><h3 className="text-2xl font-semibold tracking-[-.03em]">Data Quality, Governance &amp; Observability</h3><span className="text-xs font-semibold uppercase tracking-[.14em] text-[#b8f36b]">Governance</span></div><p className="mt-5 leading-7 text-zinc-300">Enterprise measurement standards, analytics QA, event and metric definitions, access controls, privacy-forward analytics, automated validation, and cross-platform reconciliation.</p></div><div className="rounded-3xl border border-white/10 bg-[#0c0e12] p-7 sm:p-8"><div className="flex items-center justify-between gap-5"><h3 className="text-2xl font-semibold tracking-[-.03em]">AI &amp; Analytics Automation</h3><span className="text-xs font-semibold uppercase tracking-[.14em] text-[#b8f36b]">Intelligent Ops</span></div><p className="mt-5 leading-7 text-zinc-300">Reusable AI Skills, MCP integrations, governed analytics querying, QA automation, and LLM-enabled operational workflows designed to reduce repetitive analyst work and improve self-service.</p><p className="mt-3 text-sm leading-6 text-zinc-500">Claude Enterprise · Claude Code · Databricks Genie · GCP · OAuth · agentic workflows</p></div></div></div></section>
      <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="kicker mb-4">About</p><h2 className="text-balance text-4xl font-semibold tracking-[-.045em] sm:text-5xl">Connecting enterprise data, AI, and business decisions.</h2></div><div className="space-y-5"><p className="text-lg leading-8 text-zinc-300">I specialize in global analytics platform operations, AI automation, data governance, and measurement. I build trusted systems and workflows that make data more useful across teams.</p><p className="leading-8 text-zinc-400">My work combines enterprise-scale collaboration across product, marketing, engineering, and data with firsthand experience in paid media, ecommerce, attribution, and growth. That commercial background keeps technical decisions connected to outcomes.</p></div></div></section>
      <section id="technology" className="border-y border-white/8 bg-white/[.015]"><div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24"><div className="mb-10 max-w-3xl"><p className="kicker mb-4">Technology Stack</p><h2 className="text-4xl font-semibold tracking-[-.045em] sm:text-5xl">Tools and platforms.</h2></div><div className="grid gap-3">{technologyStack.map(([title,tools]) => <div key={title} className="panel grid gap-3 rounded-2xl p-5 sm:grid-cols-[220px_1fr] sm:items-center sm:p-6"><h3 className="font-semibold">{title}</h3><p className="leading-7 text-zinc-400">{tools}</p></div>)}</div></div></section>
      <section id="credentials" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24"><div className="mb-10 max-w-4xl"><p className="kicker mb-4">Education & Credentials</p><h2 className="text-4xl font-semibold tracking-[-.045em] sm:text-5xl">Education and certifications.</h2></div><div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]"><div className="panel rounded-3xl p-7 sm:p-8"><h3 className="text-2xl font-semibold tracking-[-.03em]">Education</h3><div className="mt-6 grid gap-5">{education.map(([school,degree]) => <div key={school} className="border-t border-white/8 pt-5"><p className="font-semibold text-zinc-100">{school}</p><p className="mt-2 leading-7 text-zinc-400">{degree}</p></div>)}</div></div><div className="rounded-3xl border border-[#b8f36b]/20 bg-[#b8f36b]/[.04] p-7 sm:p-8"><h3 className="text-2xl font-semibold tracking-[-.03em]">Selected Certifications</h3><div className="mt-6 grid gap-3">{certifications.map(cert => <div key={cert} className="border-t border-white/8 pt-4 font-medium text-zinc-300">{cert}</div>)}</div></div></div></section>
      <section id="contact" className="px-6 py-20 lg:px-10 lg:py-24"><div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#b8f36b]/25 bg-[#b8f36b] p-8 text-[#090b0d] sm:p-12 lg:p-16"><p className="text-xs font-bold uppercase tracking-[.16em]">Contact</p><h2 className="mt-5 max-w-4xl text-4xl font-semibold tracking-[-.05em] sm:text-6xl">Let's connect.</h2><p className="mt-5 max-w-3xl text-lg leading-8 text-[#20251b]">Interested in my experience? Connect with me about analytics platforms, AI enablement, and data governance.</p><div className="mt-9 flex flex-wrap gap-3"><a href="mailto:kalifamshabazz@gmail.com" className="rounded-full bg-[#090b0d] px-6 py-3 text-sm font-semibold text-white">Email me</a><a href="https://www.linkedin.com/in/kalifashabazz" target="_blank" rel="noreferrer" className="rounded-full border border-black/20 px-6 py-3 text-sm font-semibold">LinkedIn</a></div></div></section>
    </main>
  );
}