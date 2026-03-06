import { useNavigate } from "react-router-dom";
import { useState } from "react";
import MobileContainer from "../components/MobileContainer";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const emailValid = /\S+@\S+\.\S+/.test(form.email);
  const passwordValid = form.password.trim() !== "";

  const isValid = emailValid && passwordValid;

  const handleLogin = () => {

    if (!isValid) {
      setShowPopup(true);
      return;
    }

    navigate("/account");
  };

  return (
    <MobileContainer>

      <h2 className="title">
        Signin to your <br /> PopX account
      </h2>

      <p className="subtitle">
        Lorem ipsum dolor sit amet,
        consectetur adipiscing elit,
      </p>

      <div className="input-group">
        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email address"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
        />
      </div>

      <button
        className={isValid ? "login-btn active" : "login-btn"}
        onClick={handleLogin}
      >
        Login
      </button>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup">
            <h3>Missing Information</h3>
            <p>Please enter a valid email and password.</p>
            <button onClick={() => setShowPopup(false)}>OK</button>
          </div>
        </div>
      )}

    </MobileContainer>
  );
}

export default Login;