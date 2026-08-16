import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    setError("");

    const savedUser = localStorage.getItem("campusUser");

    if (!savedUser) {
      setError("Account not found. Please create an account first.");
      return;
    }

    const user = JSON.parse(savedUser);

    if (
      email.trim().toLowerCase() !== user.email.toLowerCase() ||
      password !== user.password
    ) {
      setError("Invalid email or password.");
      return;
    }

    localStorage.setItem("isLoggedIn", "true");

    // Dashboard route अजून बनवलेला नाही,
    // म्हणून सध्या Home वर redirect.
    navigate("/dashboard");
  };

  return (
    <div className="auth-page">

      {/* LEFT SIDE */}
      <div className="auth-left">

        <Link to="/" className="auth-logo">
          🎓 Campus<span>Connect</span>
        </Link>

        <div className="auth-left-content">

          <div className="auth-big-icon">
            🚀
          </div>

          <h1>
            Welcome
            <span> Back!</span>
          </h1>

          <p>
            Continue your journey towards your dream career.
            Explore opportunities, build skills and grow with
            CampusConnect.
          </p>

          <div className="auth-benefits">

            <div>
              <span>✓</span>
              <p>Discover career opportunities</p>
            </div>

            <div>
              <span>✓</span>
              <p>Build industry-ready skills</p>
            </div>

            <div>
              <span>✓</span>
              <p>Track your career progress</p>
            </div>

          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">

        <div className="auth-card">

          <div className="auth-card-header">

            <div className="auth-icon">
              🔐
            </div>

            <h2>Login to your account</h2>

            <p>
              Enter your details to continue
            </p>

          </div>

          <form onSubmit={handleLogin}>

            {/* EMAIL */}
            <div className="form-group">

              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

            </div>

            {/* PASSWORD */}
            <div className="form-group">

              <label>Password</label>

              <div className="password-box">

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Show or hide password"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>

              </div>

            </div>

            {/* ERROR */}
            {error && (
              <div className="auth-error">
                ⚠️ {error}
              </div>
            )}

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="auth-submit"
            >
              Login 🚀
            </button>

          </form>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <p className="auth-switch">
            Don't have an account?

            <Link to="/signup">
              Create Account
            </Link>
          </p>

          <Link to="/" className="back-home">
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;