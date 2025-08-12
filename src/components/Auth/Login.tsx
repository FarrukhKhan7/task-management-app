import React, { useRef, useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const { login } = useAuth();
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleAuthError = (error: any) => {
    let errorMessage = "Failed to log in";
    switch (error.code) {
      case 'auth/invalid-credential':
        errorMessage = "Invalid email or password";
        break;
      case 'auth/user-not-found':
        errorMessage = "No account found with this email";
        break;
      default:
        errorMessage = error.message || "Login failed";
    }
    setError(errorMessage);
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setError("");
      setLoading(true);
      await login(
        emailRef.current?.value || "",
        passwordRef.current?.value || ""
      );
      navigate("/");
    } catch (error: any) {
      handleAuthError(error);
    }

    setLoading(false);
  }

  return (
    <>
      <div className="bg-gray-50">
        <div className="min-h-screen flex flex-col items-center justify-center py-6 px-4">
          <div className="max-w-[480px] w-full">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
              <h1 className="text-slate-900 text-center text-3xl font-semibold">Sign in</h1>
              {error && <div className="mt-4 p-3 bg-red-100 text-center border border-red-400 text-red-700 rounded">{error}</div>}
              <form onSubmit={handleSubmit} className="mt-12 space-y-6">
                <div>
                  <label className="text-slate-900 text-sm font-medium mb-2 block">Email</label>
                  <div className="relative flex items-center">
                    <input name="email" ref={emailRef} type="email" required className="w-full text-slate-900 text-sm border border-slate-300 px-4 py-3 pr-8 rounded-md outline-blue-600" placeholder="Enter email" />
                  </div>
                </div>
                <div>
                  <label className="text-slate-900 text-sm font-medium mb-2 block">Password</label>
                  <div className="relative flex items-center">
                    <input name="password" minLength={6} ref={passwordRef} type="password" required className="w-full text-slate-900 text-sm border border-slate-300 px-4 py-3 pr-8 rounded-md outline-blue-600" placeholder="Enter password" />
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="text-sm">
                    <Link to="/forgot-password" className="text-blue-600 hover:underline font-semibold">Forgot Password?</Link>
                  </div>
                </div>
                <div className="!mt-12">
                  <button disabled={loading} type="submit" className="w-full py-2 px-4 text-[15px] font-medium tracking-wide rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                    Sign in
                  </button>
                </div>
                <p className="text-slate-900 text-sm !mt-6 text-center">Don't have an account? <Link to="/signup" className="text-blue-600 hover:underline ml-1 whitespace-nowrap font-semibold">Register here</Link></p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}