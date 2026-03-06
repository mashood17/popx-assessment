import { useNavigate } from "react-router-dom";
import { useState } from "react";
import MobileContainer from "../components/MobileContainer";

function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes"
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const isValid =
    form.name.trim() !== "" &&
    form.phone.trim() !== "" &&
    /\S+@\S+\.\S+/.test(form.email) &&
    form.password.trim() !== "";

  const handleSubmit = () => {
    if (!isValid) {
      setShowPopup(true);
      return;
    }

    navigate("/account");
  };

  return (
    <MobileContainer>

      <h2 className="title">
        Create your <br /> PopX account
      </h2>

      <div className="input-group">
        <label>Full Name*</label>
        <input
          type="text"
          name="name"
          placeholder="Marry Doe"
          value={form.name}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Phone number*</label>
        <input
          type="text"
          name="phone"
          placeholder="Enter phone number"
          value={form.phone}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Email address*</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email address"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Password*</label>
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Company name</label>
        <input
          type="text"
          name="company"
          placeholder="Company name"
          value={form.company}
          onChange={handleChange}
        />
      </div>

      <div className="agency-section">
        <p className="agency-label">Are you an Agency?*</p>

        <div className="agency-options">

          <label className="radio-option">
            <input
              type="radio"
              name="agency"
              value="yes"
              checked={form.agency === "yes"}
              onChange={handleChange}
            />
            <span>Yes</span>
          </label>

          <label className="radio-option">
            <input
              type="radio"
              name="agency"
              value="no"
              checked={form.agency === "no"}
              onChange={handleChange}
            />
            <span>No</span>
          </label>

        </div>
      </div>

      <button
        className="create-btn"
        onClick={handleSubmit}
      >
        Create Account
      </button>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup">
            <h3>Missing Information</h3>
            <p>Please fill all required fields correctly.</p>
            <button onClick={() => setShowPopup(false)}>OK</button>
          </div>
        </div>
      )}

    </MobileContainer>
  );
}

export default Signup;