import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./logout.scss";
import SideBar from "../../compenents/sidebar/Sidebar";

const Logout = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

const handleLogout = useCallback(async () => {
  setLoading(true);

  try {
    await new Promise(resolve => setTimeout(resolve, 1500));

    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.clear();

    navigate('/login', { replace: true });
  } catch (error) {
    console.error('Logout error:', error);
  }
}, [navigate]);

  useEffect(() => {
  if (countdown > 0) {
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  } else {
    handleLogout();
  }
}, [countdown, handleLogout]);

  const cancelLogout = () => {
    navigate(-1); // Go back to previous page
  };

  if (loading) {
    return (
      <div className="logout-loading">
        <div className="loading-container">
          <div className="logout-icon">👋</div>
          <div className="loading-spinner"></div>
          <p>Logging out...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="logout-page">
      <SideBar />
      <div className="logout-content">
        {/* Header */}
        <header className="logout-header">
          <button 
            onClick={cancelLogout}
            className="back-button"
            disabled={loading}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
          <h1>Logout</h1>
        </header>

        {/* Main Content */}
        <main className="logout-main">
          {!showConfirm ? (
            // Initial logout prompt
            <div className="logout-prompt">
              <div className="logout-illustration">
                <div className="user-avatar">👤</div>
                <div className="logout-arrow">→</div>
                <div className="door-icon">🚪</div>
              </div>
              
              <div className="logout-message">
                <h2>Are you sure you want to logout?</h2>
                <p>You'll need to login again to access your account.</p>
              </div>

              <div className="logout-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={cancelLogout}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={() => setShowConfirm(true)}
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            // Confirmation with countdown
            <div className="logout-confirm">
              <div className="confirm-icon">⚠️</div>
              
              <div className="confirm-content">
                <h2>Logging out in...</h2>
                <div className="countdown-circle">
                  <span className="countdown-number">{countdown}</span>
                </div>
                <p>Click "Cancel" to stay logged in</p>
              </div>

              <div className="confirm-actions">
                <button 
                  className="btn btn-large btn-secondary"
                  onClick={cancelLogout}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </main>

        {/* Footer Info */}
        <footer className="logout-footer">
          <div className="session-info">
            <span>Session active since:</span>
            <span>2:34 PM Today</span>
          </div>
          <div className="logout-tips">
            <p>💡 Tip: Use "Remember me" to stay logged in longer</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Logout;