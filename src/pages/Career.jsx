import { useNavigate } from "react-router-dom";

const careerData = {
  dsa: { emoji: "⚙️", title: "DSA / Competitive Programmer", desc: "You thrive on logic, efficiency, and solving hard problems. You would excel as a Software Engineer at top product companies like Google, Amazon, or Microsoft." },
  web: { emoji: "🎨", title: "Web / Frontend Developer", desc: "You are a builder and creator who loves making things people use and love. You would thrive as a Frontend Developer, Full Stack Engineer, or UI/UX Engineer." },
  ai:  { emoji: "🤖", title: "AI / ML Engineer", desc: "You are fascinated by the cutting edge - teaching machines to think, learn, and create. You would excel as an ML Engineer, AI Researcher, or Data Scientist." },
  analytics: { emoji: "📊", title: "Data Analyst / Data Scientist", desc: "You love finding meaning in numbers and turning raw data into clear decisions. You would thrive as a Data Analyst, BI Engineer, or Data Scientist." },
};

const fieldLabels = { dsa: "DSA / Problem Solving", web: "Web Development", ai: "Artificial Intelligence", analytics: "Data Analytics" };

function Career() {
  const navigate = useNavigate();
  const saved = JSON.parse(localStorage.getItem("pf_result") || "null");
  const scores = saved?.scores ?? { dsa: 25, web: 25, ai: 25, analytics: 25 };
  const topField = saved?.topField ?? "dsa";
  const career = careerData[topField];
  const total = Object.values(scores).reduce((a, b) => a + b, 0) || 1;
  const pct = (f) => Math.round((scores[f] / total) * 100);

  return (
    <div className="result-page">
      <div className="result-card">
        <div className="result-emoji">{career.emoji}</div>
        <h1>Your Best Match</h1>
        <div className="result-career">{career.title}</div>
        <p className="result-score">Match Score: <span>{pct(topField)}%</span></p>
        <div className="result-bars">
          {Object.keys(scores).map((f) => (
            <div className="result-bar-item" key={f}>
              <div className="result-bar-label">
                <span>{fieldLabels[f]}</span>
                <span>{pct(f)}%</span>
              </div>
              <div className="result-bar-track">
                <div className="result-bar-fill" style={{ width: `${pct(f)}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="result-desc">{career.desc}</div>
        <div className="result-actions">
          <button onClick={() => navigate("/")}>Back to Home</button>
          <button onClick={() => navigate("/assessment")}>Retake Assessment</button>
        </div>
      </div>
    </div>
  );
}

export default Career;