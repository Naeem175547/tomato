import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useState } from "react";
import { authService } from "../config.ts";
import type { LoginResponse, User } from "../types.ts";
import { errorMessage } from "../utils/errorMessage.ts";

interface Props {
  onLogin: (user: User) => void;
}

const Login = ({ onLogin }: Props) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const googleLogin = useGoogleLogin({
    flow: "auth-code",
    onSuccess: async ({ code }) => {
      setLoading(true);
      setError("");
      try {
        const { data } = await axios.post<LoginResponse>(
          `${authService}/api/auth/login`,
          { code },
        );
        localStorage.setItem("token", data.token);
        onLogin(data.user);
      } catch (err) {
        setError(errorMessage(err, "Login failed"));
      } finally {
        setLoading(false);
      }
    },
    onError: () => setError("Google login was cancelled"),
  });

  return (
    <div>
      <h1>Tomato</h1>
      <button onClick={() => googleLogin()} disabled={loading}>
        {loading ? "Signing in..." : "Continue with Google"}
      </button>
      {error && <p>{error}</p>}
    </div>
  );
};

export default Login;
