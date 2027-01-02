
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password) {
      setError("Please enter username and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/api/login/", {
        username: username.trim(),
        password,
      });

      const token =
        response.data.token ||
        response.data.key ||
        response.data.auth_token;

      if (!token) {
        throw new Error("Authentication token was not returned by the server.");
      }

      localStorage.setItem("authToken", token);

      navigate("/profile", { replace: true });
    } catch (err) {
      const data = err.response?.data;

      if (data) {
        const message =
          data.non_field_errors?.[0] ||
          data.detail ||
          data.message ||
          data.error ||
          "Invalid username or password.";

        setError(
          typeof message === "string"
            ? message
            : "Login failed. Please check your credentials."
        );
      } else {
        setError(err.message || "Unable to connect to the server.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="brand">
          <div className="brand-icon">A</div>
          <h2>AuthSpace</h2>
        </div>

        <h1>Welcome Back!</h1>
        <p className="subtitle">
          Sign in to access your personal dashboard.
        </p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          <button
            type="submit"
            className="primary-btn"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/register">Create account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
