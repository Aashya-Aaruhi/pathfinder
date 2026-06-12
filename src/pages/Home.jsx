import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleStart = () => {
    if (user) navigate("/assessment");
    else navigate("/login");
  };

  const result = JSON.parse(localStorage.getItem("pf_result") || "null");

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">Path<span>Finder</span></div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          {user ? (
            <>
              <span className="nav-user">Hi, {user.name.split(" ")[0]}</span>
              <button className="nav-btn-outline" onClick={logout}>Logout</button>
            </>
          ) : (
            <button className="nav-btn" onClick={() => navigate("/login")}>Login / Sign Up</button>
          )}
        </div>
      </nav>

      <div className="container">
        <div className="hero">
          <div className="left">
            <p className="eyebrow">Career Guidance Platform</p>
            <h1>
              Confused between<br />
              <span className="highlight">DSA, Web Dev,</span><br />
              AI or Analytics?
            </h1>
            <p className="subtitle">
              Stop switching every few weeks. Discover the path that matches your strengths and build your future with real direction and confidence.
            </p>
           
            <div className="stats-row">
              <div className="stat-item">
                <div className="stat-number">4<span>+</span></div>
                <div className="stat-label">Career Paths</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">20</div>
                <div className="stat-label">Questions</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">90<span>d</span></div>
                <div className="stat-label">Commit Plan</div>
              </div>
            </div>
          </div>

          <div className="right">
            <div className="roadmap-card">
              <div className="card-header">
                <h3>Your Journey</h3>
                <span className="card-badge">4 steps</span>
              </div>
              <div className="step step-clickable" onClick={handleStart}>
                <div className="step-num">01</div>
                <div className="step-text">Assessment</div>
                <span className="step-arrow">&#8594;</span>
              </div>
              <div className={`step ${result ? "step-clickable" : "step-locked"}`} onClick={() => result && navigate("/result")}>
                <div className="step-num">02</div>
                <div className="step-text">Career Match</div>
                <span className="step-arrow">{result ? "→" : "🔒"}</span>
              </div>
              <div className={`step ${result ? "step-clickable" : "step-locked"}`} onClick={() => result && navigate("/roadmap")}>
                <div className="step-num">03</div>
                <div className="step-text">Roadmap</div>
                <span className="step-arrow">{result ? "→" : "🔒"}</span>
              </div>
              <div className={`step ${result ? "step-clickable" : "step-locked"}`} onClick={() => result && navigate("/tracking")}>
                <div className="step-num">04</div>
                <div className="step-text">Progress Tracking</div>
                <span className="step-arrow">{result ? "→" : "🔒"}</span>
              </div>
              <div className="card-footer">
                <div className="progress-label">
                  <span>Overall Progress</span>
                  <span>{result ? "25%" : "0%"}</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: result ? "25%" : "0%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;