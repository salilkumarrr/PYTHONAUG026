
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function EditProfile() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    gender: "",
    phone: "",
    address: "",
    city: "",
    district: "",
    state: "",
    country: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/api/profile/");
        setFormData({
          gender: response.data.gender || "",
          phone: response.data.phone || "",
          address: response.data.address || "",
          city: response.data.city || "",
          district: response.data.district || "",
          state: response.data.state || "",
          country: response.data.country || ""
        });
      } catch (error) {
        setMessage("Unable to load profile.");
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await api.put("/api/profile/", formData);
      setMessage("Profile updated successfully!");

      setTimeout(() => {
        navigate("/profile");
      }, 1000);

    } catch (error) {
      setMessage(
        error.response?.data?.error || "Profile update failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Edit Your Profile</h2>
        <p>Update your personal information</p>

        <form onSubmit={handleSubmit}>

          <label>Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          {[
            ["phone", "Phone Number"],
            ["address", "Address"],
            ["city", "City"],
            ["district", "District"],
            ["state", "State"],
            ["country", "Country"]
          ].map(([name, label]) => (
            <div className="form-group" key={name}>
              <label>{label}</label>

              {name === "address" ? (
                <textarea
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  placeholder={`Enter ${label.toLowerCase()}`}
                />
              ) : (
                <input
                  type="text"
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  placeholder={`Enter ${label.toLowerCase()}`}
                />
              )}
            </div>
          ))}

          {message && <p>{message}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/profile")}
          >
            Cancel
          </button>

        </form>
      </div>
    </div>
  );
}

export default EditProfile;
