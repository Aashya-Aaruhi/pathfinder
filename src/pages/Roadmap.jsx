import { useNavigate } from "react-router-dom";

const roadmaps = {
  dsa: {
    title: "DSA / Competitive Programming", emoji: "⚙️", color: "#6366f1",
    phases: [
      { phase: "Phase 1 — Week 1-2", title: "Foundation", items: ["Learn Big O Notation & Time Complexity", "Arrays, Strings, HashMaps basics", "Solve 20 Easy problems on LeetCode", "Practice: Two Sum, Valid Anagram, Contains Duplicate"] },
      { phase: "Phase 2 — Week 3-4", title: "Core Data Structures", items: ["Linked Lists (singly + doubly)", "Stacks and Queues", "Binary Search mastery", "Solve 30 Easy-Medium problems"] },
      { phase: "Phase 3 — Week 5-6", title: "Trees & Graphs", items: ["Binary Trees, BST", "DFS and BFS traversal", "Graph basics (adjacency list)", "Solve 25 Medium problems"] },
      { phase: "Phase 4 — Week 7-8", title: "Dynamic Programming", items: ["1D DP: Fibonacci, Climbing Stairs", "2D DP: Grid problems", "Knapsack pattern", "Solve 20 Medium-Hard problems"] },
      { phase: "Phase 5 — Week 9-10", title: "Advanced Topics", items: ["Heaps and Priority Queues", "Tries", "Union Find / Disjoint Sets", "Solve 15 Hard problems"] },
      { phase: "Phase 6 — Week 11-12", title: "Interview Prep", items: ["Mock interview on Pramp or Interviewing.io", "LeetCode 75 revision", "System Design basics", "Apply to 5 companies this week"] },
    ],
    resources: ["LeetCode", "NeetCode.io", "Striver A-Z DSA Sheet", "Codeforces"],
  },
  web: {
    title: "Web / Frontend Developer", emoji: "🎨", color: "#ec4899",
    phases: [
      { phase: "Phase 1 — Week 1-2", title: "HTML & CSS Mastery", items: ["Semantic HTML5 elements", "CSS Flexbox and Grid", "Responsive design principles", "Build 3 static pages from scratch"] },
      { phase: "Phase 2 — Week 3-4", title: "JavaScript Core", items: ["DOM manipulation", "ES6+ features (arrow functions, destructuring)", "Fetch API and async/await", "Build a weather or todo app"] },
      { phase: "Phase 3 — Week 5-6", title: "React Fundamentals", items: ["Components and Props", "useState and useEffect hooks", "React Router for navigation", "Build a multi-page React app"] },
      { phase: "Phase 4 — Week 7-8", title: "Advanced React", items: ["Context API / Redux basics", "Custom hooks", "API integration with real backend", "Build a full CRUD application"] },
      { phase: "Phase 5 — Week 9-10", title: "Tools & Ecosystem", items: ["Git and GitHub collaboration", "Tailwind CSS or styled-components", "Testing basics with Jest", "Deploy on Vercel or Netlify"] },
      { phase: "Phase 6 — Week 11-12", title: "Portfolio & Jobs", items: ["Build 2-3 polished portfolio projects", "Write README for each project", "LinkedIn + GitHub profile cleanup", "Apply to 10 frontend roles"] },
    ],
    resources: ["The Odin Project", "roadmap.sh/frontend", "Scrimba React course", "Kevin Powell YouTube"],
  },
  ai: {
    title: "AI / ML Engineer", emoji: "🤖", color: "#8b5cf6",
    phases: [
      { phase: "Phase 1 — Week 1-2", title: "Math & Python Basics", items: ["Linear Algebra essentials (vectors, matrices)", "Statistics and probability basics", "Python: NumPy and Pandas", "Complete Python for Data Science on Kaggle"] },
      { phase: "Phase 2 — Week 3-4", title: "Machine Learning Foundations", items: ["Supervised vs Unsupervised learning", "Linear Regression, Logistic Regression", "Decision Trees and Random Forests", "Scikit-learn hands-on practice"] },
      { phase: "Phase 3 — Week 5-6", title: "Deep Learning", items: ["Neural Networks from scratch", "PyTorch or TensorFlow basics", "CNNs for image classification", "Build an image classifier project"] },
      { phase: "Phase 4 — Week 7-8", title: "NLP & Modern AI", items: ["Text preprocessing and embeddings", "Transformers and attention mechanism", "Fine-tuning a HuggingFace model", "Build a sentiment analysis tool"] },
      { phase: "Phase 5 — Week 9-10", title: "MLOps & Deployment", items: ["Model evaluation and validation", "FastAPI to serve ML models", "Docker basics", "Deploy a model on Hugging Face Spaces"] },
      { phase: "Phase 6 — Week 11-12", title: "Portfolio & Kaggle", items: ["Complete 2 Kaggle competitions", "Write 1 Medium article about your project", "GitHub with 3+ AI projects", "Apply to ML Engineer roles"] },
    ],
    resources: ["fast.ai", "3Blue1Brown YouTube", "Andrej Karpathy YouTube", "Kaggle Learn"],
  },
  analytics: {
    title: "Data Analyst / Data Scientist", emoji: "📊", color: "#06b6d4",
    phases: [
      { phase: "Phase 1 — Week 1-2", title: "Excel & SQL Basics", items: ["Excel: pivot tables, VLOOKUP, charts", "SQL: SELECT, WHERE, GROUP BY, JOIN", "Practice on SQLZoo or Mode Analytics", "Analyze a sample dataset end to end"] },
      { phase: "Phase 2 — Week 3-4", title: "Python for Data", items: ["Pandas: data cleaning and wrangling", "Matplotlib and Seaborn for visualization", "Exploratory Data Analysis (EDA)", "Kaggle datasets: clean + visualize 2 datasets"] },
      { phase: "Phase 3 — Week 5-6", title: "Statistics & Probability", items: ["Descriptive statistics (mean, median, std)", "Hypothesis testing and p-values", "A/B testing fundamentals", "Apply stats to a real business question"] },
      { phase: "Phase 4 — Week 7-8", title: "Dashboards & BI Tools", items: ["Tableau or Power BI basics", "Build an interactive sales dashboard", "Google Looker Studio (free)", "Present 1 data story to a friend"] },
      { phase: "Phase 5 — Week 9-10", title: "Advanced Analysis", items: ["Regression models for prediction", "Cohort analysis and funnel analysis", "Customer segmentation with clustering", "End-to-end analysis project"] },
      { phase: "Phase 6 — Week 11-12", title: "Portfolio & Jobs", items: ["3 case study projects on GitHub", "SQL practice on StrataScratch", "Build data portfolio on Notion", "Apply to Data Analyst roles"] },
    ],
    resources: ["Alex The Analyst YouTube", "StrataScratch SQL", "Tableau Public", "Google Data Analytics Certificate"],
  },
};

function Roadmap() {
  const navigate = useNavigate();
  const stored = JSON.parse(localStorage.getItem("pf_result") || "null");
  const career = stored?.career || "web";
  const rm = roadmaps[career];

  return (
    <div className="roadmap-page">
      <nav className="navbar">
        <div className="nav-logo">Path<span>Finder</span></div>
        <div style={{ display: "flex", gap: "0.8rem" }}>
          <button className="nav-btn-outline" onClick={() => navigate("/")}>Home</button>
          <button className="nav-btn-outline" onClick={() => navigate("/tracking")}>Tracking</button>
        </div>
      </nav>
      <div className="roadmap-content">
        <div className="roadmap-header">
          <span className="rm-emoji">{rm.emoji}</span>
          <h1>90-Day Roadmap</h1>
          <p className="rm-career" style={{ color: rm.color }}>{rm.title}</p>
          <p className="rm-sub">Follow this plan consistently and you will be job-ready in 90 days.</p>
        </div>
        <div className="phases-grid">
          {rm.phases.map((p, i) => (
            <div className="phase-card" key={i}>
              <div className="phase-label">{p.phase}</div>
              <div className="phase-title">{p.title}</div>
              <ul className="phase-items">
                {p.items.map((item, j) => (
                  <li key={j}><span className="phase-dot" style={{ background: rm.color }}></span>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="resources-section">
          <h2>Top Resources</h2>
          <div className="resources-list">
            {rm.resources.map((r, i) => (
              <div className="resource-tag" key={i} style={{ borderColor: rm.color, color: rm.color }}>{r}</div>
            ))}
          </div>
        </div>
        <div className="roadmap-actions">
          <button className="rm-btn" onClick={() => navigate("/tracking")} style={{ background: rm.color }}>Start Tracking Progress</button>
          <button className="rm-btn-outline" onClick={() => navigate("/result")}>Back to Results</button>
        </div>
      </div>
    </div>
  );
}

export default Roadmap;