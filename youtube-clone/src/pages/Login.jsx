import { useState } from "react";

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    if (!password.trim()) {
      setError("Password is required");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    localStorage.setItem("user", JSON.stringify({ email }));
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen bg-yt-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-yt-bg-secondary rounded p-8 space-y-6">
          <div className="flex justify-center mb-6">
            <svg width="80" height="56" viewBox="0 0 34 24" fill="#FF0000">
              <path d="M33.222 3.77c-.39-1.46-1.54-2.61-3-3C28.32.16 17 0 17 0S5.68.16 3.78.77c-1.46.39-2.61 1.54-3 3C.16 5.68 0 12 0 12s.16 6.32.78 8.23c.39 1.46 1.54 2.61 3 3 1.9.61 13.22.77 13.22.77s11.32-.16 13.22-.77c1.46-.39 2.61-1.54 3-3 .62-1.91.78-8.23.78-8.23s-.16-6.32-.78-8.23zM13.5 17.5v-11l8.5 5.5-8.5 5.5z"></path>
            </svg>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <h2 className="text-xl font-semibold text-yt-text mb-6">Sign in</h2>

            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-yt-text"
              >
                Email address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2 bg-yt-bg border border-gray-600 rounded-lg text-yt-text placeholder-yt-text-tertiary focus:outline-none focus:border-yt-accent focus:ring-1 focus:ring-yt-accent transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-yt-text"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-2 bg-yt-bg border border-gray-600 rounded-lg text-yt-text placeholder-yt-text-tertiary focus:outline-none focus:border-yt-accent focus:ring-1 focus:ring-yt-accent transition-colors"
              />
            </div>

            {error && (
              <div className="px-4 py-3 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-yt-accent text-yt-bg rounded-lg font-semibold hover:bg-blue-600 transition-colors mt-6 text-base"
            >
              Sign in
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
