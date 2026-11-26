"use client";

import { useEffect, useRef, useState } from "react";

type Tab = "template" | "summary" | "mindmap" | "todo";

const TABS: { id: Tab; label: string }[] = [
  { id: "template", label: "Template" },
  { id: "summary", label: "Summary" },
  { id: "mindmap", label: "Mind Map" },
  { id: "todo", label: "To-Do" },
];

const Check = () => (
  <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M2 5.2l2.2 2.2L8 3.5" />
  </svg>
);

const TODOS = [
  "Confirm the November launch week with retail partners.",
  "Engineering: deliver final firmware by 24 October.",
  "Schedule the go/no-go review for Monday the 27th.",
  "Draft the regional partner briefing once the date is locked.",
  "Share the summary with the leadership channel.",
];

const STEPS: { tab: Tab; title: string; body: string; chips?: boolean }[] = [
  {
    tab: "template",
    title: "Choose what it was.",
    body: "A meeting, a lecture, a speech, a class. Six templates shape the output around the kind of conversation you had, and translation turns a recording in one language into notes in another.",
    chips: true,
  },
  {
    tab: "summary",
    title: "Read it in a minute.",
    body: "A high-precision transcript becomes a summary that reads the way a good chief of staff writes: what was decided, what’s still open, and who said what.",
  },
  {
    tab: "mindmap",
    title: "See the shape of it.",
    body: "Conversation flow becomes a mind map with one tap. Branches follow the threads of the discussion, so an hour of talk fits on one screen.",
  },
  {
    tab: "todo",
    title: "Then act on it.",
    body: "Action items are pulled out and listed with owners. Tick them off in the app, or hand the list to your team before anyone has left the room.",
  },
];

type MMNode = { x: number; y: number; w: number; h: number; label: string; tx: number; ty: number; root?: boolean };

const MM_NODES: MMNode[] = [
  { x: 4, y: 56, w: 30, h: 16, label: "Q4 launch", tx: 19, ty: 66.5, root: true },
  { x: 60, y: 15, w: 36, h: 14, label: "Timing", tx: 78, ty: 24.5 },
  { x: 60, y: 57, w: 36, h: 14, label: "Engineering", tx: 78, ty: 66.5 },
  { x: 60, y: 99, w: 36, h: 14, label: "Marketing", tx: 78, ty: 108.5 },
  { x: 110, y: 5, w: 38, h: 13, label: "Week of 10 Nov", tx: 129, ty: 14 },
  { x: 110, y: 25, w: 38, h: 13, label: "Retail window", tx: 129, ty: 34 },
  { x: 110, y: 47, w: 38, h: 13, label: "Firmware 24 Oct", tx: 129, ty: 56 },
  { x: 110, y: 67, w: 38, h: 13, label: "Go/no-go 27th", tx: 129, ty: 76 },
  { x: 110, y: 89, w: 38, h: 13, label: "Partner brief", tx: 129, ty: 98 },
  { x: 110, y: 109, w: 38, h: 13, label: "Regional PR", tx: 129, ty: 118 },
];

const MM_LINES = [
  "M34 64 C48 64 48 22 60 22",
  "M34 64 C48 64 48 64 60 64",
  "M34 64 C48 64 48 106 60 106",
  "M96 22 C104 22 104 12 110 12",
  "M96 22 C104 22 104 32 110 32",
  "M96 64 C104 64 104 54 110 54",
  "M96 64 C104 64 104 74 110 74",
  "M96 106 C104 106 104 96 110 96",
  "M96 106 C104 106 104 116 110 116",
];

const TEMPLATES: { name: string; desc: string }[] = [
  { name: "Meeting", desc: "Summary, To-do list" },
  { name: "Speech", desc: "Key points, Issues" },
  { name: "Oral presentation", desc: "Viewpoints & conclusions" },
  { name: "Key points", desc: "Points & overview" },
  { name: "Lecture", desc: "Theme & highlights" },
  { name: "Class notes", desc: "Knowledge & explanations" },
];

export default function PhoneScene() {
  const [tab, setTab] = useState<Tab>("template");
  const [autoDone, setAutoDone] = useState(false);
  /* selected template, shared by the chips beside the phone and the cards on its screen */
  const [template, setTemplate] = useState(TEMPLATES[0].name);
  const pickTemplate = (name: string) => {
    setTemplate(name);
    setTab("template");
  };
  const stepsRef = useRef<HTMLDivElement>(null);

  /* the second to-do ticks itself shortly after the To-Do tab opens */
  useEffect(() => {
    setAutoDone(false);
    if (tab !== "todo" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setAutoDone(true), 900);
    return () => clearTimeout(id);
  }, [tab]);

  /* on desktop, scrolling through the steps drives the phone's tab */
  useEffect(() => {
    const box = stepsRef.current;
    if (!box || !matchMedia("(min-width: 901px)").matches) return;
    const so = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) setTab((e.target as HTMLElement).dataset.tab as Tab);
        }),
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    box.querySelectorAll(".step").forEach((s) => so.observe(s));
    return () => so.disconnect();
  }, []);

  const panelCls = (id: Tab) => `panel${tab === id ? " on" : ""}`;

  return (
    <div className="scroll-scene">
      <div className="phone-col rv">
        <div className="phone" role="group" aria-label="Kira app preview">
          <div className="screen">
            <div className="sbar">
              <span>9:41</span>
              <span>●●●● ⌔</span>
            </div>
            <div className="topline">
              <span aria-hidden="true" style={{ fontSize: 16, color: "#2a2f3a" }}>
                ‹
              </span>
              <div className="pill">
                <span className="play">
                  <svg viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
                    <path d="M2 1l7 4-7 4z" />
                  </svg>
                </span>
                <span className="mini" />
              </div>
              <span aria-hidden="true" style={{ fontSize: 16, color: "#2a2f3a", letterSpacing: 2 }}>
                ⋮
              </span>
            </div>
            <div className="tabs" role="tablist" aria-label="Result views">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="tab"
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={tab === t.id}
                  aria-controls={`pn-${t.id}`}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="panels">
              <div className={panelCls("template")} id="pn-template" role="tabpanel" aria-labelledby="tab-template">
                <h4>Select template</h4>
                <div className="tpl" role="group" aria-label="Templates">
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.name}
                      type="button"
                      className={template === t.name ? "sel" : undefined}
                      aria-pressed={template === t.name}
                      onClick={() => pickTemplate(t.name)}
                    >
                      <b>{t.name}</b>
                      <small>{t.desc}</small>
                    </button>
                  ))}
                </div>
                <div className="lang">
                  <div>
                    <b>Recording language</b>
                    <span>English ›</span>
                  </div>
                  <div>
                    <b>Translation language</b>
                    <span>Arabic ›</span>
                  </div>
                </div>
                <div className="gen">Generate now</div>
              </div>

              <div className={panelCls("summary")} id="pn-summary" role="tabpanel" aria-labelledby="tab-summary">
                <h4>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M3 3h10M3 6.5h10M3 10h6" />
                  </svg>
                  Q4 launch sync · 42 min
                </h4>
                <p>
                  The team agreed to move the launch to the second week of November to capture the full retail window. Engineering commits to final firmware by the 24th, with a go/no-go review the following Monday. Marketing will brief regional partners once the date is locked.
                </p>
                <h4>Key points</h4>
                <ul className="kp">
                  <li>Launch moves to the week of 10 November.</li>
                  <li>Final firmware due 24 October; freeze after that.</li>
                  <li>Go/no-go review set for the 27th.</li>
                  <li>Partner briefing follows date confirmation.</li>
                </ul>
                <div className="foot">Contains AI-generated content, for reference only</div>
              </div>

              <div className={panelCls("mindmap")} id="pn-mindmap" role="tabpanel" aria-labelledby="tab-mindmap">
                <h4>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <circle cx="3" cy="8" r="1.5" />
                    <circle cx="13" cy="4" r="1.5" />
                    <circle cx="13" cy="12" r="1.5" />
                    <path d="M4.5 8h3v-4h4M7.5 8v4h4" />
                  </svg>
                  Mind map
                </h4>
                <svg className="mm" viewBox="0 0 150 128" role="img" aria-label="Mind map of the meeting: launch timing, engineering, marketing">
                  {MM_LINES.map((d) => (
                    <path key={d} className="ln" d={d} />
                  ))}
                  {MM_NODES.map((n) => (
                    <g key={n.label} className="n">
                      <rect className={n.root ? "nd root" : "nd"} x={n.x} y={n.y} width={n.w} height={n.h} rx={n.root ? 4 : 3} />
                      <text x={n.tx} y={n.ty} textAnchor="middle" fontWeight={n.root ? 700 : undefined}>
                        {n.label}
                      </text>
                    </g>
                  ))}
                </svg>
                <div className="foot">Contains AI-generated content, for reference only</div>
              </div>

              <div className={panelCls("todo")} id="pn-todo" role="tabpanel" aria-labelledby="tab-todo">
                <h4>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <rect x="2.5" y="2.5" width="11" height="11" rx="2" />
                    <path d="M5 8l2 2 4-4" />
                  </svg>
                  To-Do list
                </h4>
                <ul className="todo" id="todo">
                  {TODOS.map((t, i) => (
                    <li key={t} className={i === 0 || (i === 1 && autoDone) ? "done" : undefined}>
                      <span className="box">
                        <Check />
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className="foot">Contains AI-generated content, for reference only</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="steps" id="steps" ref={stepsRef}>
        {STEPS.map((s) => (
          <div key={s.tab} className={`step${tab === s.tab ? " active" : ""}`} data-tab={s.tab}>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            {s.chips && (
              <div className="chips" role="group" aria-label="Choose a template">
                {TEMPLATES.map((t) => (
                  <button
                    key={t.name}
                    type="button"
                    className={template === t.name ? "chip on" : "chip"}
                    aria-pressed={template === t.name}
                    onClick={() => pickTemplate(t.name)}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
