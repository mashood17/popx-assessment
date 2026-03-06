import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";

function Signup() {

  const navigate = useNavigate();

  return (
    <MobileContainer>

      <h2>Create your PopX account</h2>

      <input placeholder="Full Name" />
      <input placeholder="Phone number" />
      <input placeholder="Email address" />
      <input type="password" placeholder="Password" />
      <input placeholder="Company name" />

      <p>Are you an Agency?</p>

      <label>
        <input type="radio" name="agency" /> Yes
      </label>

      <label>
        <input type="radio" name="agency" /> No
      </label>

      <button
        className="primary"
        onClick={() => navigate("/account")}
      >
        Create Account
      </button>

    </MobileContainer>
  );
}

export default Signup;