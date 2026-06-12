import { useLocation, useNavigate } from "react-router-dom";

const careerData = {
  dsa: { emoji: "⚙️", title: "DSA / Competitive Programmer", desc: "You thrive on logic, efficiency, and solving hard problems. You would excel as a Software Engineer at top product companies like Google, Amazon, or Microsoft. Your strength is algorithmic thinking - turning complex problems into elegant solutions." },
  web: { emoji: "🎨", title: "Web / Frontend Developer", desc: "You are a builder and creator who loves making things people use and love. You would thrive as a Frontend Developer, Full Stack Engineer, or UI/UX Engineer. Your superpower is translating ideas into beautiful, functional experiences." },
  ai:  { emoji: "🤖", title: "AI / ML Engineer", desc: "You are fascinated by the cutting edge - teaching machines to think, learn, and create. You would excel as an ML Engineer, AI Researcher, or Data Scientist. You are literally building the future." },
  analytics: { emoji: "📊", title: "Data Analyst / Data Scientist", desc: "You love finding meaning in numbers and turning raw data into clear decisions. You would thrive as a Data Analyst, BI Engineer, or Data Scientist. Your strength is making the invisible visible." },
};

const fieldLabels = { dsa: "DSA / Problem Solving", web: "Web Development", ai: "Artificial Intelligence", analytics: "Data Analytics" };

function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const scores = state?.scores ?? { dsa: 0, web: 0, ai: 0, analytics: 0 };
  const topField = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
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
              <div className="result-bar-label"><span>{fieldLabels[f]}</span><span>{pct(f)}%</span></div>
              <div className="result-bar-track"><div className="result-bar-fill" style={{ width: `${pct(f)}%` }} /></div>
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
export default Result;
