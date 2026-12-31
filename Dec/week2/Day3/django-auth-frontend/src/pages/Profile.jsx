
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/api/profile/");
        setUser(response.data);
      } catch (err) {
        setError(
          err.response?.data?.detail ||
          "Unable to load profile information."
        );

        if (err.response?.status === 401) {
          localStorage.removeItem("authToken");
          localStorage.removeItem("authUser");
          navigate("/login", { replace: true });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = async () => {
    const token = localStorage.getItem("authToken");

    setLoggingOut(true);

    try {
      await api.post("/api/logout/");
    } catch (err) {
      console.error("Logout API error:", err);
    } finally {
      // Always clear the local session.
      localStorage.removeItem("authToken");
      localStorage.removeItem("authUser");

      navigate("/login", { replace: true });
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        Loading your profile...
      </div>
    );
  }

  if (error && !user) {
    return (
      <div className="loading-screen">
        <p>{error}</p>
        <button
          className="primary-btn"
          onClick={() => navigate("/login")}
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="brand">
          <div className="brand-icon">A</div>
          <h2>AuthSpace</h2>
        </div>

        <button
          className="logout-btn"
          onClick={handleLogout}
          disabled={loggingOut}
        >
          {loggingOut ? "Logging out..." : "Logout"}
        </button>
      </header>

      <main className="profile-content">
        <div className="profile-card">
          <div className="profile-avatar">
            {user?.username?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <span className="status-badge">
            Authenticated User
          </span>

          <h1>Welcome, {user?.username}!</h1>

          <p className="subtitle">
            Your account is successfully authenticated.
          </p>

          <div className="profile-info">
            <div className="info-item">
              <span>Username</span>
              <strong>{user?.username || "Not available"}</strong>
            </div>

            <div className="info-item">
              <span>Email Address</span>
              <strong>{user?.email || "Not available"}</strong>
            </div>
          </div>

          <button
            className="primary-btn"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            {loggingOut ? "Logging out..." : "Sign Out"}
          </button>
        </div>
      </main>
    </div>
  );
}

export default Profile;
