import React, { useState } from "react";
import axios from "axios";
import "./Questions.css";

const Questions = () => {
  const [topic, setTopic] = useState("");
  const [role, setRole] = useState("");
  const [skills, setSkills] = useState("");
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const generateQuestions = async () => {
    if (!topic && !role) {
      alert("Please enter a topic or role.");
      return;
    }
    setLoading(true);
    setQuestions([]);

    try {
      const payload = { topic, role, skills };
      // const res = await axios.post("http://localhost:8080/api/questions/generate", payload);
      const res = await axios.post("http://localhost:8080/api/gemini/questions", payload); // for gemini

      // res.data is a list of {questionText, category, difficulty}
      // setQuestions(res.data || []);
      console.log("res :"+res);
      setQuestions(res.questions || []); // gemini

    } catch (err) {
      console.error(err);
      setQuestions([{ questionText: "❌ Failed to generate questions. See console." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="questions-container">
      <h2>🎯 AI-Powered Interview Question Generator</h2>

      <div className="input-box">
        <label>Topic</label>
        <input
          type="text"
          placeholder="Ex: Java, Spring Boot"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
      </div>

      <div className="input-box">
        <label>Role (optional)</label>
        <input
          type="text"
          placeholder="Ex: Backend Java Developer"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
      </div>

      <div className="input-box">
        <label>Skills (optional)</label>
        <input
          type="text"
          placeholder="Ex: Spring Boot, REST, MySQL"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
        />
      </div>

      <button onClick={generateQuestions} disabled={loading} className="generate-btn">
        {loading ? "Generating..." : "Generate Questions"}
      </button>

      {questions.length > 0 && (
        <div className="question-list">
          <h3>Generated Questions:</h3>
          <ul>
            {questions.map((q, i) => (
              <li key={i}>
                <strong>{q.category}</strong> ({q.difficulty}) — {q.questionText}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Questions;
