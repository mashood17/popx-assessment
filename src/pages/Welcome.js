import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";

function Welcome() {

  const navigate = useNavigate();

  return (
    <MobileContainer>

      <h2>Welcome to PopX</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <button
        className="primary"
        onClick={() => navigate("/signup")}
      >
        Create Account
      </button>

      <button
        className="secondary"
        onClick={() => navigate("/login")}
      >
        Already Registered? Login
      </button>

    </MobileContainer>
  );
}

export default Welcome;