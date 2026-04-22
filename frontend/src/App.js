import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// ✅ Components
import Navbar from './components/Navbar';

// ✅ Pages
import Register from './pages/Register';
import Login from './pages/Login';
import Interview from './pages/Interview';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Questions from './pages/Questions'; // ✅ Added

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          {/* Auth Routes */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          {/* App Routes */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/interview" element={<Interview />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/questions" element={<Questions />} /> {/* ✅ Added */}

          {/* Default Route */}
          <Route
            path="/"
            element={
              <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <h2>Welcome to the AI Interview Simulator 🎯</h2>
                <p>Login or Register to get started!</p>
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
