
import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ArrowLeft, LockKeyhole, Mail } from "lucide-react";
import { useAdminAuth } from "../hooks/useAdminAuth";

export default function AdminLogin() {
  const navigate = useNavigate();
  const { login, isAuthenticated, isLoading } = useAdminAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    try {
      await login({ email: email.trim(), password });
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in. Please try again."
      );
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#EAF0F7] via-[#F9FAFB] to-[#F8E9EC] px-5 py-12">
      <Link
        to="/"
        className="absolute left-5 top-6 inline-flex items-center gap-2 text-sm font-medium text-[#223752] transition hover:text-[#D2223E] sm:left-8"
      >
        <ArrowLeft size={17} />
        Back to website
      </Link>

      <div className="w-full max-w-md rounded-2xl border border-white/70 bg-white/85 p-7 shadow-xl shadow-[#223752]/10 backdrop-blur-md sm:p-10">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#223752] text-white">
            <LockKeyhole size={25} />
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#D2223E]">
            IJ Administration
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-[#223752]">
            Welcome Back
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Sign in to manage your Insights and website content.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-[#223752]"
            >
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                id="email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your admin email"
                className="w-full rounded-xl border border-gray-200 bg-[#F9FAFB] py-3.5 pl-11 pr-4 text-sm text-[#223752] outline-none transition placeholder:text-gray-400 focus:border-[#6e94c4] focus:ring-2 focus:ring-[#6e94c4]/20"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-[#223752]"
            >
              Password
            </label>

            <div className="relative">
              <LockKeyhole
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-gray-200 bg-[#F9FAFB] py-3.5 pl-11 pr-4 text-sm text-[#223752] outline-none transition placeholder:text-gray-400 focus:border-[#6e94c4] focus:ring-2 focus:ring-[#6e94c4]/20"
              />
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-[#D2223E] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#D2223E]/20 transition hover:bg-[#B91D35] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-gray-400">
          Authorized administrators only.
        </p>
      </div>
    </div>
  );
}
