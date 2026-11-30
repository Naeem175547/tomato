import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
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
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="w-full max-w-sm space-y-6">
        <h1 className="text-center text-3xl font-bold text-[#E23744]">
          Tomato
        </h1>

        <p className="text-center text-sm text-gray-500">
          Log in or sign up to continue
        </p>

        <button
          onClick={() => googleLogin()}
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-300 bg-white px-4 py-3 hover:bg-gray-50 disabled:opacity-50"
        >
          <FcGoogle size={20} />
          {loading ? "Signing in..." : "Continue with Google"}
        </button>

        {error && <p className="text-center text-sm text-red-500">{error}</p>}
      </div>
    </div>
  );
};

export default Login;
