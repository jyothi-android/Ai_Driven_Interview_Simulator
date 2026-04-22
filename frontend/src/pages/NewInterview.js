import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./NewInterview.css";

const NewInterview = () => {
  const [jobRole, setJobRole] = useState("");
  const [experience, setExperience] = useState("");
  const navigate = useNavigate();
  const userId = 1; // Replace with actual user

  const handleStartInterview = async () => {
    if (!jobRole || !experience) {
      alert("Please fill in all fields!");
      return;
    }

    const newResult = {
      userId,
      jobRole,
      experience,
      question: "",
      answer: "",
      feedback: "",
      score: 0,
    };

    try {
      await axios.post("http://localhost:8080/api/results/save", newResult);
      navigate("/interview");
    } catch (err) {
      console.error("Error saving result:", err);
      alert("Failed to start interview!");
    }
  };

  return (
    <div className="new-interview-container">
      <h2>Start a New Mock Interview</h2>

      <div className="form-group">
        <label>Job Role</label>
        <input
          type="text"
          placeholder="e.g. Full Stack Developer"
          value={jobRole}
          onChange={(e) => setJobRole(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Experience</label>
        <input
          type="text"
          placeholder="e.g. 3 Years"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
        />
      </div>

      <button className="start-btn" onClick={handleStartInterview}>
        Start Interview
      </button>
    </div>
  );
};

export default NewInterview;
