import { useState } from "react";

const goals = [
  { id: "pullups", label: "Pull-Ups", target: 20, unit: "reps", icon: "↑", color: "#00FF94" },
  { id: "pushups", label: "Push-Ups", target: 50, unit: "reps", icon: "⬇", color: "#FF6B35" },
  { id: "run", label: "5K Run", target: "22:30", unit: "min", icon: "⟶", color: "#4FC3F7" },
];

const benchmarkTests = {
  pullups: {
    title: "Pull-Up Benchmark",
    protocol: [
      "Find a pull-up bar. Dead hang, full grip.",
      "Do as many pull-ups as possible with full range of motion (chin over bar, arms fully extended at bottom).",
      "No kipping. Rest at bottom but keep hands on bar.",
      "Stop when you can't complete a full rep.",
      "Record your number.",
    ],
    levels: [
      { range: "0–3", label: "Beginner", plan: "Start with negatives + band-assisted" },
      { range: "4–8", label: "Intermediate", plan: "Greasing the groove + volume work" },
      { range: "9–14", label: "Advanced", label2: "Solid base", plan: "Ladder sets + weighted work" },
      { range: "15–19", label: "Near Goal", plan: "Peak protocol — you're close!" },
    ],
  },
  pushups: {
    title: "Push-Up Benchmark",
    protocol: [
      "Get in a plank position, hands shoulder-width apart.",
      "Do as many push-ups as possible without stopping.",
      "Full range: chest almost touches floor, arms lock out at top.",
      "No sagging hips or half-reps.",
      "Stop when form breaks down completely.",
      "Record your number.",
    ],
    levels: [
      { range: "0–15", label: "Beginner", plan: "Daily practice, 3–4 sets of 8–10" },
      { range: "16–29", label: "Intermediate", plan: "Volume days + greasing the groove" },
      { range: "30–39", label: "Solid", plan: "Push-up ladders + density training" },
      { range: "40–49", label: "Near Goal", plan: "Endurance sets + max effort days" },
    ],
  },
  run: {
    title: "5K Baseline Run",
    protocol: [
      "Go to your track (Cara Lumbaya or any 400m loop).",
      "Warm up with 5 min easy jog + dynamic stretches.",
      "Run 5km (12.5 laps on a 400m track) at the fastest pace you can sustain.",
      "Do NOT sprint the first km — go comfortably hard.",
      "Record your total time and note where you slowed down.",
    ],
    levels: [
      { range: ">30 min", label: "Building Base", plan: "Easy runs + walk breaks, build to 25 min" },
      { range: "26–30 min", label: "Developing", plan: "3x/week runs + one tempo session" },
      { range: "23–25 min", label: "Close", plan: "Tempo intervals at 4:30/km pace" },
      { range: "<23 min", label: "At Goal!", plan: "Maintain and refine — you're there!" },
    ],
  },
};

const weeklySchedule = [
  {
    day: "Monday",
    label: "Upper Strength",
    sessions: [
      { type: "pullups", detail: "Pull-up ladder: 1-2-3-2-1 → build to 1-2-3-4-5-4-3-2-1" },
      { type: "pushups", detail: "5 sets of max × 60%: if max=20, do 5×12" },
    ],
    rest: false,
  },
  {
    day: "Tuesday",
    label: "Run Day",
    sessions: [{ type: "run", detail: "Easy 4–5km @ conversational pace (Zone 2)" }],
    rest: false,
  },
  {
    day: "Wednesday",
    label: "Grease the Groove",
    sessions: [
      { type: "pullups", detail: "Every 2 hrs: 40–50% of max reps (not to failure)" },
      { type: "pushups", detail: "Every 2 hrs: 40–50% of max reps (not to failure)" },
    ],
    rest: false,
  },
  {
    day: "Thursday",
    label: "Tempo Run",
    sessions: [{ type: "run", detail: "3–4km at target race pace (4:30/km). 1km warm-up + cool-down." }],
    rest: false,
  },
  {
    day: "Friday",
    label: "Upper Volume",
    sessions: [
      { type: "pullups", detail: "3 × max reps + 2 × negatives (5 sec down)" },
      { type: "pushups", detail: "100 push-up challenge: 10 sets × 10, or however broken up" },
    ],
    rest: false,
  },
  {
    day: "Saturday",
    label: "Long Run",
    sessions: [{ type: "run", detail: "6–8km easy, or a full 5K time trial every 4 weeks" }],
    rest: false,
  },
  {
    day: "Sunday",
    label: "Rest & Recover",
    sessions: [{ type: "rest", detail: "Light walking, stretching, or complete rest. Eat well, sleep 8hrs." }],
    rest: true,
  },
];

const program12Week = [
  {
    phase: "Phase 1",
    weeks: "Weeks 1–4",
    subtitle: "Build the Base",
    pullups: "Negatives + band-assisted. 3×5 negatives (5 sec down). 4×3 band-assisted. Grease the groove daily.",
    pushups: "Daily volume: 5×10–15. Grease the groove on off days. One max-out test at end of week 4.",
    run: "3 runs/week. 2 easy (4–5km) + 1 longer (6km). Focus on consistency, not pace.",
    goal: "Build habit & base volume",
  },
  {
    phase: "Phase 2",
    weeks: "Weeks 5–8",
    subtitle: "Progressive Overload",
    pullups: "Ladder sets (1-2-3-4-3-2-1). Add one rung each week. Introduce light weight assistance if needed.",
    pushups: "Push-up ladders + density blocks: 10 min AMRAP push-ups, track total. Add 5 reps/set weekly.",
    run: "Add one tempo run/week at 4:30/km. 2 easy + 1 tempo + 1 long (7km). Monthly time trial.",
    goal: "Intensity and specificity",
  },
  {
    phase: "Phase 3",
    weeks: "Weeks 9–11",
    subtitle: "Peak & Sharpen",
    pullups: "Max effort sets + cluster sets (sets of 5 with 15s rest). Aim for 15+ reps in best set.",
    pushups: "Two max-effort sessions/week. Aim for 40+ in one set. One 100-rep session for endurance.",
    run: "Two tempo/interval sessions/week. 4×1km at 4:20/km pace. Final long run at Week 10.",
    goal: "Peak performance",
  },
  {
    phase: "Test Week",
    weeks: "Week 12",
    subtitle: "Goal Attempts",
    pullups: "Mon: Full max pull-up test. Rest 2 days before.",
    pushups: "Wed: Full max push-up test.",
    run: "Sat: 5K time trial. Taper 2 days before (easy jog only).",
    goal: "Hit your numbers",
  },
];

const typeColor = { pullups: "#00FF94", pushups: "#FF6B35", run: "#4FC3F7", rest: "#555" };
const typeIcon = { pullups: "↑", pushups: "⬇", run: "⟶", rest: "◯" };

export default function FitnessGoals() {
  const [activeTab, setActiveTab] = useState("overview");
  const [activeBenchmark, setActiveBenchmark] = useState("pullups");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "benchmark", label: "Benchmark Test" },
    { id: "program", label: "12-Week Plan" },
    { id: "schedule", label: "Weekly Schedule" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0A",
      color: "#F0F0F0",
      fontFamily: "'DM Mono', 'Courier New', monospace",
      padding: "0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .tab-btn { background: none; border: none; cursor: pointer; transition: all 0.2s; }
        .tab-btn:hover { opacity: 0.8; }
        .goal-card { transition: transform 0.2s; }
        .goal-card:hover { transform: translateY(-2px); }
        .bench-btn { background: none; border: none; cursor: pointer; transition: all 0.2s; }
        .bench-btn:hover { opacity: 0.9; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
      `}</style>

      {/* Header */}
      <div style={{ borderBottom: "1px solid #1A1A1A", padding: "32px 32px 0" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 4 }}>
            <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, letterSpacing: 6, color: "#555", textTransform: "uppercase" }}>Ahmed · 2026</span>
          </div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 36, fontWeight: 800, letterSpacing: -1, lineHeight: 1, marginBottom: 28 }}>
            FITNESS<br />
            <span style={{ color: "#00FF94" }}>GOALS</span>
          </h1>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 0 }}>
            {tabs.map(tab => (
              <button key={tab.id} className="tab-btn" onClick={() => setActiveTab(tab.id)} style={{
                padding: "10px 20px",
                fontSize: 12,
                letterSpacing: 2,
                textTransform: "uppercase",
                color: activeTab === tab.id ? "#F0F0F0" : "#444",
                borderBottom: activeTab === tab.id ? "2px solid #00FF94" : "2px solid transparent",
                fontFamily: "'DM Mono', monospace",
              }}>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px" }}>

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div>
            <p style={{ color: "#555", fontSize: 13, letterSpacing: 1, marginBottom: 32, textTransform: "uppercase" }}>
              3 goals · 12 weeks · 1 test week
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 40 }}>
              {goals.map(g => (
                <div key={g.id} className="goal-card" style={{
                  background: "#0F0F0F",
                  border: `1px solid ${g.color}22`,
                  borderTop: `3px solid ${g.color}`,
                  borderRadius: 8,
                  padding: 24,
                }}>
                  <div style={{ fontSize: 28, marginBottom: 8, color: g.color }}>{g.icon}</div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800, color: g.color, lineHeight: 1 }}>{g.target}</div>
                  <div style={{ fontSize: 10, color: "#555", letterSpacing: 3, marginTop: 4, textTransform: "uppercase" }}>{g.unit}</div>
                  <div style={{ fontSize: 13, color: "#888", marginTop: 12 }}>{g.label}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "#0F0F0F", border: "1px solid #1A1A1A", borderRadius: 8, padding: 24, marginBottom: 20 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16, color: "#888" }}>How This Works</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  ["Step 1 → Benchmark", "Test your current max for each goal this week. Know your starting point."],
                  ["Step 2 → Follow the Plan", "12-week structured program with phases for each goal."],
                  ["Step 3 → Weekly Schedule", "6 days/week training, all 3 goals built in without overtraining."],
                  ["Step 4 → Test Week", "Week 12: attempt all 3 goals fresh and rested."],
                ].map(([title, desc]) => (
                  <div key={title} style={{ display: "flex", gap: 12 }}>
                    <div style={{ color: "#00FF94", fontSize: 10, marginTop: 3, flexShrink: 0 }}>▸</div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 4 }}>{title}</div>
                      <div style={{ fontSize: 12, color: "#555", lineHeight: 1.6 }}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: "#0A1A0F", border: "1px solid #00FF9422", borderRadius: 8, padding: 20 }}>
              <div style={{ fontSize: 12, color: "#00FF94", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>Start Here</div>
              <div style={{ fontSize: 13, color: "#888", lineHeight: 1.8 }}>
                Go to the <span style={{ color: "#F0F0F0" }}>Benchmark Test</span> tab first. Run all 3 tests this week on separate days. Then use your results to calibrate the 12-week plan.
              </div>
            </div>
          </div>
        )}

        {/* BENCHMARK */}
        {activeTab === "benchmark" && (
          <div>
            <p style={{ color: "#555", fontSize: 12, letterSpacing: 2, marginBottom: 24, textTransform: "uppercase" }}>
              Run these tests in Week 1 — separate days
            </p>
            <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
              {Object.keys(benchmarkTests).map(key => (
                <button key={key} className="bench-btn" onClick={() => setActiveBenchmark(key)} style={{
                  padding: "8px 20px",
                  borderRadius: 4,
                  fontSize: 12,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  background: activeBenchmark === key ? typeColor[key] : "#111",
                  color: activeBenchmark === key ? "#000" : "#555",
                  border: `1px solid ${activeBenchmark === key ? typeColor[key] : "#222"}`,
                  fontFamily: "'DM Mono', monospace",
                  fontWeight: 500,
                }}>
                  {key === "pullups" ? "Pull-Ups" : key === "pushups" ? "Push-Ups" : "5K Run"}
                </button>
              ))}
            </div>

            {(() => {
              const b = benchmarkTests[activeBenchmark];
              return (
                <div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, marginBottom: 24, color: typeColor[activeBenchmark] }}>{b.title}</div>

                  <div style={{ background: "#0F0F0F", border: "1px solid #1A1A1A", borderRadius: 8, padding: 24, marginBottom: 20 }}>
                    <div style={{ fontSize: 11, letterSpacing: 3, color: "#555", textTransform: "uppercase", marginBottom: 16 }}>Protocol</div>
                    {b.protocol.map((step, i) => (
                      <div key={i} style={{ display: "flex", gap: 16, marginBottom: 12, alignItems: "flex-start" }}>
                        <div style={{
                          width: 24, height: 24, borderRadius: "50%", background: typeColor[activeBenchmark] + "22",
                          color: typeColor[activeBenchmark], fontSize: 11, display: "flex", alignItems: "center",
                          justifyContent: "center", flexShrink: 0, fontWeight: 700,
                        }}>{i + 1}</div>
                        <div style={{ fontSize: 13, color: "#CCC", lineHeight: 1.7, paddingTop: 3 }}>{step}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ background: "#0F0F0F", border: "1px solid #1A1A1A", borderRadius: 8, padding: 24 }}>
                    <div style={{ fontSize: 11, letterSpacing: 3, color: "#555", textTransform: "uppercase", marginBottom: 16 }}>Where Do You Land?</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                      {b.levels.map((lvl, i) => (
                        <div key={i} style={{
                          padding: 16,
                          background: "#0A0A0A",
                          border: "1px solid #1A1A1A",
                          borderRadius: 6,
                        }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                            <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, color: typeColor[activeBenchmark] }}>{lvl.range}</span>
                            <span style={{ fontSize: 10, color: "#444", letterSpacing: 2, textTransform: "uppercase" }}>{lvl.label}</span>
                          </div>
                          <div style={{ fontSize: 12, color: "#666", lineHeight: 1.5 }}>{lvl.plan}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* 12-WEEK PROGRAM */}
        {activeTab === "program" && (
          <div>
            <p style={{ color: "#555", fontSize: 12, letterSpacing: 2, marginBottom: 28, textTransform: "uppercase" }}>
              4 phases · progressive overload · test week at the end
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {program12Week.map((phase, i) => (
                <div key={i} style={{
                  background: "#0F0F0F",
                  border: "1px solid #1A1A1A",
                  borderLeft: `3px solid ${i === 3 ? "#FFD700" : i === 2 ? "#FF6B35" : i === 1 ? "#4FC3F7" : "#00FF94"}`,
                  borderRadius: 8,
                  padding: 24,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <div>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 800 }}>{phase.phase}</div>
                      <div style={{ fontSize: 11, color: "#555", letterSpacing: 2, textTransform: "uppercase", marginTop: 2 }}>{phase.weeks} · {phase.subtitle}</div>
                    </div>
                    <div style={{ fontSize: 10, color: "#333", letterSpacing: 2, textTransform: "uppercase", textAlign: "right", maxWidth: 160 }}>{phase.goal}</div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                    {[
                      { key: "pullups", label: "Pull-Ups ↑", text: phase.pullups },
                      { key: "pushups", label: "Push-Ups ⬇", text: phase.pushups },
                      { key: "run", label: "5K ⟶", text: phase.run },
                    ].map(item => (
                      <div key={item.key} style={{ background: "#0A0A0A", borderRadius: 6, padding: 14 }}>
                        <div style={{ fontSize: 10, color: typeColor[item.key], letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>{item.label}</div>
                        <div style={{ fontSize: 12, color: "#888", lineHeight: 1.7 }}>{item.text}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* WEEKLY SCHEDULE */}
        {activeTab === "schedule" && (
          <div>
            <p style={{ color: "#555", fontSize: 12, letterSpacing: 2, marginBottom: 28, textTransform: "uppercase" }}>
              Repeat every week · adjust intensity by phase
            </p>

            {/* Legend */}
            <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
              {[["pullups", "Pull-Ups"], ["pushups", "Push-Ups"], ["run", "5K Run"], ["rest", "Rest"]].map(([key, label]) => (
                <div key={key} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: typeColor[key] }}></div>
                  <span style={{ fontSize: 11, color: "#555", letterSpacing: 1 }}>{label}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {weeklySchedule.map((day, i) => (
                <div key={i} style={{
                  display: "grid",
                  gridTemplateColumns: "100px 120px 1fr",
                  gap: 0,
                  background: day.rest ? "#080808" : "#0F0F0F",
                  border: "1px solid #1A1A1A",
                  borderRadius: 6,
                  overflow: "hidden",
                }}>
                  <div style={{
                    padding: "16px 16px",
                    borderRight: "1px solid #1A1A1A",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 13, fontWeight: 700 }}>{day.day}</div>
                  </div>
                  <div style={{
                    padding: "16px 16px",
                    borderRight: "1px solid #1A1A1A",
                    display: "flex",
                    alignItems: "center",
                  }}>
                    <div style={{ fontSize: 11, color: day.rest ? "#333" : "#888", letterSpacing: 1, textTransform: "uppercase" }}>{day.label}</div>
                  </div>
                  <div style={{ padding: "12px 20px", display: "flex", flexDirection: "column", gap: 6, justifyContent: "center" }}>
                    {day.sessions.map((s, j) => (
                      <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                        <div style={{
                          width: 6, height: 6, borderRadius: "50%", background: typeColor[s.type],
                          marginTop: 5, flexShrink: 0,
                        }}></div>
                        <div style={{ fontSize: 12, color: day.rest ? "#444" : "#888", lineHeight: 1.6 }}>{s.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 24, background: "#0A0A0A", border: "1px solid #1A1A1A", borderRadius: 8, padding: 20 }}>
              <div style={{ fontSize: 11, color: "#555", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Notes</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  "Grease the groove = sub-max reps throughout the day, not a workout session",
                  "Never train pull-ups and push-ups to failure on the same day",
                  "Sleep 7–8 hrs minimum. This is when you grow.",
                  "Every 4 weeks: replace Saturday's long run with a 5K time trial",
                ].map((note, i) => (
                  <div key={i} style={{ display: "flex", gap: 8 }}>
                    <span style={{ color: "#555", fontSize: 10, marginTop: 3 }}>—</span>
                    <span style={{ fontSize: 12, color: "#555", lineHeight: 1.6 }}>{note}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}