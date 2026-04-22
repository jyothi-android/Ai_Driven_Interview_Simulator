import React, { useState } from "react";
import "./AddInterviewModal.css"; // optional styling

const AddInterviewModal = ({ onClose, onStartInterview }) => {
  const [jobTitle, setJobTitle] = useState("");
  const [description, setDescription] = useState("");
  const [experience, setExperience] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const interviewData = {
      title: jobTitle,
      description: description,
      experience: experience,
      createdAt: new Date().toISOString(),
    };

    // ✅ Pass data back to parent Dashboard
    onStartInterview(interviewData);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Tell us more about your job interviewing</h3>
        <form onSubmit={handleSubmit}>
          <label>Job Title / Job Position</label>
          <input
            type="text"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="Ex: Full Stack Developer"
            required
          />

          <label>Job Description / Tech Stack</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ex: React, Angular, Node.js, MySQL etc"
            required
          />

          <label>Years of Experience</label>
          <input
            type="text"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            placeholder="Ex: 5"
            required
          />

          <div className="buttons">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="start-btn">
              Start Interview
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddInterviewModal;
