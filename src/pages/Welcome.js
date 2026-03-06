import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";

function Welcome() {

  const navigate = useNavigate();

  return (
    <MobileContainer bottom>

      <h2 className="title">Welcome to PopX</h2>

      <p className="subtitle">
        Lorem ipsum dolor sit amet,
        consectetur adipiscing elit,
      </p>

      <button
        className="btn primary"
        onClick={() => navigate("/signup")}
      >
        Create Account
      </button>

      <button
        className="btn secondary"
        onClick={() => navigate("/login")}
      >
        Already Registered? Login
      </button>

    </MobileContainer>
  );
}

export default Welcome;