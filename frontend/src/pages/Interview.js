import React, { useState, useEffect } from "react";
import axios from "axios";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";

function Interview() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [typedAnswer, setTypedAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [evaluation, setEvaluation] = useState(null);

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  // ✅ Fetch questions when component loads
  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      // ✅ Use POST to match backend
      const res = await axios.post("http://localhost:8080/api/gemini/questions", {
        role: "Java Developer",
        skills: "Spring Boot, REST API, MySQL",
      });

      // Extract questions array safely
      if (res.data.questions) {
        setQuestions(res.data.questions);
      } else {
        setQuestions(["⚠️ Unexpected response format."]);
      }

      setError("");
    } catch (err) {
      console.error("Error fetching questions:", err);
      setError("❌ Failed to load questions. Please check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      resetTranscript();
      setTypedAnswer("");
      setEvaluation(null);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      resetTranscript();
      setTypedAnswer("");
      setEvaluation(null);
    }
  };

  const startListening = () => {
    resetTranscript();
    SpeechRecognition.startListening({ continuous: true });
  };

  const stopListening = () => {
    SpeechRecognition.stopListening();
  };

  const handleAnswerChange = (e) => {
    setTypedAnswer(e.target.value);
  };

  const getFinalAnswer = () => {
    return typedAnswer.trim() || transcript.trim();
  };

  const submitAnswer = async () => {
    const finalAnswer = getFinalAnswer();
    if (!finalAnswer) {
      alert("⚠️ Please provide an answer (voice or text).");
      return;
    }

    setLoading(true);
    setEvaluation(null);

    try {
      const payload = {
        userId: 1,
        questionText: questions[currentIndex].questionText || questions[currentIndex],
        answerText: finalAnswer,
        topic: "Java",
      };

      await axios.post("http://localhost:8080/api/answers/submit", payload);

      const evalRes = await axios.post("http://localhost:8080/api/evaluate", {
        question: payload.questionText,
        answer: finalAnswer,
      });

      setEvaluation(evalRes.data);
      resetTranscript();
      setTypedAnswer("");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to submit or evaluate answer. Check backend logs.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>🎯 AI Interview Practice</h2>

      {loading && <p>⏳ Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && questions.length > 0 && (
        <div style={styles.card}>
          <h3>🧩 {questions[currentIndex].questionText || questions[currentIndex]}</h3>

          {/* Voice Answer Section */}
          {browserSupportsSpeechRecognition ? (
            <div style={{ marginTop: 20 }}>
              <h4>🎙️ Speak Your Answer</h4>
              <div style={styles.voiceBtns}>
                <button onClick={startListening} style={styles.btnGreen}>▶ Start</button>
                <button onClick={stopListening} style={styles.btnRed}>⏹ Stop</button>
                <button onClick={resetTranscript} style={styles.btnGray}>🔄 Reset</button>
              </div>
              <div style={styles.textBox}>
                <p><strong>{listening ? "Listening..." : "Transcript:"}</strong></p>
                <p>{transcript}</p>
              </div>
            </div>
          ) : (
            <p>❗Speech recognition not supported in this browser.</p>
          )}

          {/* Typed Answer */}
          <div style={{ marginTop: 20 }}>
            <h4>⌨️ Type Your Answer</h4>
            <textarea
              value={typedAnswer}
              onChange={handleAnswerChange}
              placeholder="Type your answer here..."
              rows="5"
              style={styles.textArea}
            />
          </div>

          <button onClick={submitAnswer} style={styles.submitBtn}>
            ✅ Submit Answer
          </button>

          {evaluation && (
            <div style={styles.evalBox}>
              <h4>🧠 Evaluation Result</h4>
              <p><strong>Score:</strong> {evaluation.score || "8/10"}</p>
              <p><strong>Feedback:</strong> {evaluation.feedback || "Good explanation!"}</p>
            </div>
          )}

          <div style={styles.buttonContainer}>
            <button onClick={handlePrev} disabled={currentIndex === 0} style={styles.navBtn}>⬅ Prev</button>
            <button onClick={handleNext} disabled={currentIndex === questions.length - 1} style={styles.navBtn}>Next ➡</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ✅ Styling
const styles = {
  container: { padding: 24, textAlign: "center", fontFamily: "Poppins, sans-serif", backgroundColor: "#f3f4f6", minHeight: "100vh" },
  card: { maxWidth: 700, margin: "20px auto", padding: 20, borderRadius: 12, boxShadow: "0 4px 10px rgba(0,0,0,0.1)", background: "white" },
  textArea: { width: "100%", padding: 10, borderRadius: 8, border: "1px solid #ddd", fontSize: 16 },
  btnGreen: { background: "#10b981", color: "white", padding: "8px 14px", borderRadius: 8, border: "none", marginRight: 8, cursor: "pointer" },
  btnRed: { background: "#ef4444", color: "white", padding: "8px 14px", borderRadius: 8, border: "none", marginRight: 8, cursor: "pointer" },
  btnGray: { background: "#9ca3af", color: "white", padding: "8px 14px", borderRadius: 8, border: "none", cursor: "pointer" },
  submitBtn: { background: "#3b82f6", color: "white", padding: "10px 18px", borderRadius: 8, marginTop: 14, border: "none", cursor: "pointer" },
  evalBox: { background: "#ecfdf5", border: "1px solid #10b981", padding: 15, marginTop: 20, borderRadius: 12 },
  buttonContainer: { display: "flex", justifyContent: "space-between", marginTop: 20 },
  navBtn: { padding: "8px 16px", borderRadius: 8, cursor: "pointer", background: "#6b7280", color: "white", border: "none" },
  voiceBtns: { display: "flex", justifyContent: "center", gap: 8 },
  textBox: { border: "1px solid #ddd", padding: 10, marginTop: 10, borderRadius: 8, background: "#f9fafb" },
};

export default Interview;
