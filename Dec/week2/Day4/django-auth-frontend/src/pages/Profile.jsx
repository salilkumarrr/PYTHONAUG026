
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/api/profile/");
        setUser(response.data);
      } catch (error) {
        setMessage("Unable to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = async () => {
    try {
      await api.post("/api/logout/");
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      localStorage.removeItem("authToken");
      localStorage.removeItem("authUser");
      navigate("/login", { replace: true });
    }
  };

  const displayValue = (value) => {
    return value && String(value).trim()
      ? value
      : "Not Updated";
  };

  if (loading) {
    return <div className="auth-container">Loading profile...</div>;
  }

  if (!user) {
    return <div className="auth-container">{message}</div>;
  }

  const profileFields = [
    ["Gender", user.gender],
    ["Phone Number", user.phone],
    ["Address", user.address],
    ["City", user.city],
    ["District", user.district],
    ["State", user.state],
    ["Country", user.country],
  ];

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>My Profile</h2>
        <p>Welcome to your personal profile</p>

        <div className="profile-details">

          <div className="form-group">
            <label>Username</label>
            <p>{displayValue(user.username)}</p>
          </div>

          <div className="form-group">
            <label>Email</label>
            <p>{displayValue(user.email)}</p>
          </div>

          {profileFields.map(([label, value]) => (
            <div className="form-group" key={label}>
              <label>{label}</label>
              <p>{displayValue(value)}</p>
            </div>
          ))}

        </div>

        <button
          type="button"
          onClick={() => navigate("/edit-profile")}
        >
          Edit Profile
        </button>

        <button
          type="button"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>
    </div>
  );
}

export default Profile;
