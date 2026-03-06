import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";

function Login() {

  const navigate = useNavigate();

  return (
    <MobileContainer>

      <h2>Signin to your PopX account</h2>

      <input placeholder="Email Address" />
      <input type="password" placeholder="Password" />

      <button
        className="primary"
        onClick={() => navigate("/account")}
      >
        Login
      </button>

    </MobileContainer>
  );
}

export default Login;