import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login, signup } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    setError("");
    if (!email || !password || (!isLogin && !name)) {
      setError("Please fill all fields.");
      return;
    }
    const result = isLogin ? login(email, password) : signup(name, email, password);
    if (result.success) navigate("/");
    else setError(result.message);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">Path<span>Finder</span></div>
        <h2>{isLogin ? "Welcome back" : "Create account"}</h2>
        <p className="login-sub">{isLogin ? "Login to access your career roadmap" : "Start your career discovery journey"}</p>

        {!isLogin && (
          <div className="input-group">
            <label>Full Name</label>
            <input type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
        )}
        <div className="input-group">
          <label>Email</label>
          <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
        </div>

        {error && <div className="login-error">{error}</div>}

        <button className="login-btn" onClick={handleSubmit}>
          {isLogin ? "Login" : "Create Account"}
        </button>

        <p className="login-toggle">
          {isLogin ? "New here? " : "Already have account? "}
          <span onClick={() => { setIsLogin(!isLogin); setError(""); }}>
            {isLogin ? "Create account" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;