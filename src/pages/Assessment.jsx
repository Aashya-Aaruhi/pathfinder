import { useState } from "react";
import { useNavigate } from "react-router-dom";

const questions = [
  { section: "Problem Solving", text: "When you face a difficult problem, what excites you most?", options: [
    { label: "Breaking it into logical steps and finding the optimal solution", scores: { dsa: 3, web: 0, ai: 1, analytics: 1 } },
    { label: "Creating an intuitive design that people love to use", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "Digging into the data to find what is really going on", scores: { dsa: 1, web: 0, ai: 1, analytics: 3 } },
    { label: "Exploring how an intelligent system could solve it automatically", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Team Role", text: "In a team project, what role do you naturally take?", options: [
    { label: "Building the core logic and making things efficient", scores: { dsa: 3, web: 0, ai: 1, analytics: 0 } },
    { label: "Designing the interface and user experience", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "Analyzing data and presenting findings", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "Researching advanced solutions and new approaches", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Satisfaction", text: "Which task sounds most satisfying to complete?", options: [
    { label: "Solving a complex algorithm challenge", scores: { dsa: 3, web: 0, ai: 1, analytics: 0 } },
    { label: "Launching a website that looks stunning on all devices", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "Creating a dashboard that reveals hidden business insights", scores: { dsa: 0, web: 1, ai: 1, analytics: 3 } },
    { label: "Training a model that makes accurate predictions", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Free Time", text: "You have 3 free hours. What are you most likely to do?", options: [
    { label: "Solve brain teasers or competitive coding problems", scores: { dsa: 3, web: 0, ai: 1, analytics: 0 } },
    { label: "Work on a personal website or creative UI project", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "Explore interesting datasets or trends online", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "Watch or experiment with new AI tools and research", scores: { dsa: 0, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Challenge Type", text: "What kind of challenge do you enjoy most?", options: [
    { label: "Logical complexity - optimizing and problem-solving", scores: { dsa: 3, web: 0, ai: 1, analytics: 1 } },
    { label: "Creative freedom - designing something beautiful", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "Data investigation - understanding numbers and trends", scores: { dsa: 1, web: 0, ai: 1, analytics: 3 } },
    { label: "Experimental innovation - pushing technology boundaries", scores: { dsa: 0, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Learning Style", text: "When learning something new, you prefer:", options: [
    { label: "Step-by-step practice with clear logic behind each step", scores: { dsa: 3, web: 1, ai: 1, analytics: 0 } },
    { label: "Visual examples I can immediately apply and build", scores: { dsa: 0, web: 3, ai: 0, analytics: 1 } },
    { label: "Real-world data and evidence to back up concepts", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "Deep theory and research to understand fundamentals", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Achievement", text: "What gives you the biggest sense of achievement?", options: [
    { label: "Cracking a difficult problem no one else could solve", scores: { dsa: 3, web: 0, ai: 1, analytics: 0 } },
    { label: "Building something people find beautiful and easy to use", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "Discovering an insight that changes how people see data", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "Creating a system that learns and improves on its own", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "One Week Task", text: "If you had to spend a week on one task, which?", options: [
    { label: "Optimizing an algorithm to run 10x faster", scores: { dsa: 3, web: 0, ai: 2, analytics: 0 } },
    { label: "Redesigning a popular app's entire user interface", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "Studying market trends and building a business report", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "Training and fine-tuning an AI model from scratch", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Content Preference", text: "What type of YouTube content attracts you most?", options: [
    { label: "Competitive programming and algorithm explanations", scores: { dsa: 3, web: 0, ai: 1, analytics: 0 } },
    { label: "UI/UX design, frontend builds, and dev vlogs", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "Data stories, finance, and analytics explainers", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "AI research, future tech, and ML tutorials", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Self Description", text: "Which statement describes you best?", options: [
    { label: "I love solving hard problems in the most efficient way", scores: { dsa: 3, web: 0, ai: 1, analytics: 0 } },
    { label: "I love creating things that people enjoy using", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "I love understanding why things happen through data", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "I love exploring what technology can do next", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Help Requests", text: "What do friends usually ask help from you for?", options: [
    { label: "Explaining logic or helping debug their code", scores: { dsa: 3, web: 1, ai: 1, analytics: 0 } },
    { label: "Making designs or creative projects look good", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "Finding facts, researching or making sense of numbers", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "Explaining new tech, tools, or AI stuff", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "School Interest", text: "Which subject interested you most in school or college?", options: [
    { label: "Mathematics and discrete structures", scores: { dsa: 3, web: 0, ai: 2, analytics: 1 } },
    { label: "Computer graphics, HCI, or web technologies", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "Statistics, probability, or economics", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "Artificial intelligence, neural networks, or robotics", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Motivation", text: "What motivates you more?", options: [
    { label: "Beating a challenge and finding the optimal solution", scores: { dsa: 3, web: 0, ai: 1, analytics: 0 } },
    { label: "Seeing someone enjoy something I built", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "Making sense of messy information and presenting it clearly", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "Pushing the boundary of what machines can do", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Dream Build", text: "If you could build something, what would it be?", options: [
    { label: "A super-fast search engine or route optimizer", scores: { dsa: 3, web: 1, ai: 1, analytics: 0 } },
    { label: "A beautiful app or website people use every day", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "A powerful business intelligence or reporting tool", scores: { dsa: 0, web: 1, ai: 1, analytics: 3 } },
    { label: "An AI assistant that genuinely understands humans", scores: { dsa: 0, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Endurance", text: "Which activity feels less tiring even after hours?", options: [
    { label: "Sitting with a hard problem until I figure it out", scores: { dsa: 3, web: 0, ai: 1, analytics: 0 } },
    { label: "Tweaking designs and layouts until they are perfect", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "Cleaning, transforming, and interpreting datasets", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "Reading research, trying models, and experimenting", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Approach", text: "How do you naturally approach a complex situation?", options: [
    { label: "Break it into sub-problems and solve step by step", scores: { dsa: 3, web: 0, ai: 1, analytics: 1 } },
    { label: "Sketch out ideas and visualize the end result first", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "Gather as much data as possible before deciding", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "Experiment quickly and iterate based on results", scores: { dsa: 1, web: 1, ai: 3, analytics: 1 } },
  ]},
  { section: "Work Environment", text: "Which work environment would you enjoy most?", options: [
    { label: "A competitive engineering team solving hard problems", scores: { dsa: 3, web: 0, ai: 1, analytics: 0 } },
    { label: "A product design team building user-facing features", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "A data team finding insights to drive business decisions", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "An AI research lab exploring the future of technology", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Tech Excitement", text: "What excites you most about technology?", options: [
    { label: "How clever algorithms solve impossible problems efficiently", scores: { dsa: 3, web: 0, ai: 2, analytics: 0 } },
    { label: "How great design makes complex things feel simple", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "How data reveals patterns hidden to the human eye", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "How AI is starting to think, create, and understand", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Dataset Reaction", text: "If given a huge dataset, what would you do first?", options: [
    { label: "Write an efficient algorithm to process and sort it", scores: { dsa: 3, web: 0, ai: 1, analytics: 1 } },
    { label: "Build a clean dashboard to visualize it", scores: { dsa: 0, web: 2, ai: 0, analytics: 3 } },
    { label: "Run statistics to find correlations and outliers", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "Feed it into a model to make predictions", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
  { section: "Career Vision", text: "What kind of career sounds most fulfilling to you?", options: [
    { label: "Building systems that scale and handle millions of users", scores: { dsa: 3, web: 1, ai: 1, analytics: 0 } },
    { label: "Creating products that millions of people interact with daily", scores: { dsa: 0, web: 3, ai: 0, analytics: 0 } },
    { label: "Turning raw data into decisions that shape strategies", scores: { dsa: 0, web: 0, ai: 1, analytics: 3 } },
    { label: "Building AI that solves problems nobody has solved before", scores: { dsa: 1, web: 0, ai: 3, analytics: 1 } },
  ]},
];

function Assessment() {
  const navigate = useNavigate();
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const progress = ((currentQ + 1) / questions.length) * 100;
  const q = questions[currentQ];

  const selectOption = (i) => setAnswers((prev) => ({ ...prev, [currentQ]: i }));

  const handleNext = () => {
    if (answers[currentQ] === undefined) {
      alert("Please select an option first!");
      return;
    }
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      const scores = { dsa: 0, web: 0, ai: 0, analytics: 0 };
      Object.entries(answers).forEach(([qi, oi]) => {
        const s = questions[qi].options[oi].scores;
        scores.dsa += s.dsa;
        scores.web += s.web;
        scores.ai += s.ai;
        scores.analytics += s.analytics;
      });
      const topField = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
      localStorage.setItem("pf_result", JSON.stringify({ scores, topField }));
      navigate("/result", { state: { scores } });
    }
  };

  const handlePrev = () => { if (currentQ > 0) setCurrentQ(currentQ - 1); };

  return (
    <div className="assessment-page">
      <div className="assessment-card">
        <p className="question-count">Question {currentQ + 1} of {questions.length}</p>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="section-label">{q.section}</p>
        <h2>{q.text}</h2>
        <div className="options">
          {q.options.map((opt, i) => (
            <button
              key={i}
              className={`option-btn ${answers[currentQ] === i ? "selected" : ""}`}
              onClick={() => selectOption(i)}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <div className="assessment-buttons">
          <button onClick={handlePrev} disabled={currentQ === 0}>Previous</button>
          <button onClick={handleNext}>
            {currentQ === questions.length - 1 ? "See Results" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Assessment;