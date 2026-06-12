import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const milestones = {
  dsa: ["Learn Big O Notation", "Arrays & HashMaps done", "Linked Lists done", "Binary Search mastered", "Trees & Graphs done", "DP basics done", "50 LeetCode problems solved", "100 LeetCode problems solved", "Mock interview done", "Applied to 5 companies"],
  web: ["HTML & CSS basics done", "Built first static page", "JavaScript ES6+ done", "Built a DOM project", "React basics done", "React Router done", "Built full CRUD app", "Deployed on Vercel", "Portfolio projects ready", "Applied to 10 jobs"],
  ai: ["Python + NumPy done", "ML basics understood", "First Scikit-learn model", "Deep Learning intro done", "Built image classifier", "NLP project done", "Model deployed", "Kaggle competition entered", "3 AI projects on GitHub", "Applied to ML roles"],
  analytics: ["Excel pivots mastered", "SQL basics done", "Python Pandas done", "EDA project done", "Statistics basics done", "A/B testing understood", "Dashboard built", "End-to-end project done", "Portfolio on GitHub", "Applied to analyst roles"],
};

const careerColors = { dsa: "#6366f1", web: "#ec4899", ai: "#8b5cf6", analytics: "#06b6d4" };

function Tracking() {
  const navigate = useNavigate();
  const stored = JSON.parse(localStorage.getItem("pf_result") || "null");
  const career = stored?.career || "web";
  const color = careerColors[career];
  const tasks = milestones[career];
  const storageKey = `pf_tracking_${career}`;

  const [checked, setChecked] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : new Array(tasks.length).fill(false);
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(checked));
  }, [checked, storageKey]);

  const toggle = (i) => {
    const next = [...checked];
    next[i] = !next[i];
    setChecked(next);
  };

  const done = checked.filter(Boolean).length;
  const pct = Math.round((done / tasks.length) * 100);

  return (
    <div className="tracking-page">
      <nav className="navbar">
        <div className="nav-logo">Path<span>Finder</span></div>
        <div style={{ display: "flex", gap: "0.8rem" }}>
          <button className="nav-btn-outline" onClick={() => navigate("/")}>Home</button>
          <button className="nav-btn-outline" onClick={() => navigate("/roadmap")}>Roadmap</button>
        </div>
      </nav>
      <div className="tracking-content">
        <div className="tracking-header">
          <h1>Progress Tracker</h1>
          <p className="tracking-sub">Track your 90-day journey milestone by milestone.</p>
        </div>
        <div className="tracking-overview">
          <div className="overview-circle" style={{ borderColor: color }}>
            <span className="overview-pct" style={{ color }}>{pct}%</span>
            <span className="overview-label">Complete</span>
          </div>
          <div className="overview-stats">
            <div className="ov-stat"><span className="ov-num" style={{ color }}>{done}</span><span className="ov-txt">Done</span></div>
            <div className="ov-stat"><span className="ov-num">{tasks.length - done}</span><span className="ov-txt">Left</span></div>
            <div className="ov-stat"><span className="ov-num">{tasks.length}</span><span className="ov-txt">Total</span></div>
          </div>
        </div>
        <div className="tracking-bar-wrap">
          <div className="tracking-bar-track">
            <div className="tracking-bar-fill" style={{ width: `${pct}%`, background: color }} />
          </div>
        </div>
        <div className="milestones-list">
          {tasks.map((task, i) => (
            <div key={i} className={`milestone-item ${checked[i] ? "milestone-done" : ""}`} onClick={() => toggle(i)}>
              <div className="milestone-check" style={{ borderColor: checked[i] ? color : "#cbd5e1", background: checked[i] ? color : "transparent" }}>
                {checked[i] && <span>✓</span>}
              </div>
              <span className="milestone-text">{task}</span>
              <span className="milestone-num">#{i + 1}</span>
            </div>
          ))}
        </div>
        {pct === 100 && (
          <div className="tracking-complete">
            🎉 You completed the entire 90-day roadmap! You are job-ready. Start applying now.
          </div>
        )}
      </div>
    </div>
  );
}

export default Tracking;