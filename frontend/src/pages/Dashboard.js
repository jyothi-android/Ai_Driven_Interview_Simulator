import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import Navbar from "./Navbar";

const Dashboard = () => {
  const navigate = useNavigate();
  const [results, setResults] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [jobRole, setJobRole] = useState("");
  const [experience, setExperience] = useState("");
  const [description, setDescription] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
      return;
    }
    setUser(storedUser);

    axios
      .get(`http://localhost:8080/api/results/get/${storedUser.id}`)
      .then((res) => setResults(res.data))
      .catch((err) => console.error("Error fetching results:", err));
  }, [navigate]);

  const handleSaveInterview = async () => {
    if (!jobRole || !experience || !description) {
      alert("Please fill all fields before starting the interview.");
      return;
    }

    const newResult = {
      userId: user.id,
      jobRole,
      experience: `${experience} Years`,
      description,
      question: "",
      answer: "",
      feedback: "",
      score: 0,
      createdAt: new Date(),
    };

    try {
      await axios.post("http://localhost:8080/api/results/save", newResult);
      setShowModal(false);
      navigate("/interview");
    } catch (error) {
      console.error("Error saving new interview:", error);
      alert("Failed to save. Please try again!");
    }
  };

  return (
    <>
      <Navbar />
      <div className="dashboard-wrapper">
        <div className="dashboard-header">
          <h2>Dashboard</h2>
          <p>Create and start your AI Mock Interview</p>
        </div>

        <div className="add-card" onClick={() => setShowModal(true)}>
          <span className="add-icon">+</span>
          <p>Add New</p>
        </div>

        <h3 className="section-title">Previous Mock Interviews</h3>

        <div className="card-container">
          {results.length > 0 ? (
            results.map((result) => (
              <div key={result.id} className="interview-card">
                <h4>{result.jobRole}</h4>
                <p>{result.experience}</p>
                <p>
                  Created At:{" "}
                  {result.createdAt
                    ? new Date(result.createdAt).toLocaleDateString()
                    : "N/A"}
                </p>

                <div className="card-buttons">
                  <button
                    className="feedback-btn"
                    onClick={() => alert(result.feedback || "No feedback yet!")}
                  >
                    Feedback
                  </button>
                  <button
                    className="start-btn"
                    onClick={() => navigate("/interview")}
                  >
                    Start
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">No previous interviews found.</p>
          )}
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h3>Tell us more about your job interview</h3>

              <label>Job Title / Job Position</label>
              <input
                type="text"
                placeholder="Ex: Full Stack Developer"
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
              />

              <label>Job Description / Tech Stack</label>
              <textarea
                placeholder="Ex: React, Node.js, MySQL etc."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <label>Years of Experience</label>
              <input
                type="text"
                placeholder="Ex: 3"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
              />

              <div className="modal-buttons">
                <button
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button className="start-btn" onClick={handleSaveInterview}>
                  Start Interview
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Dashboard;
