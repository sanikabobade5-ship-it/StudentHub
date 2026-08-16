import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Mobile validation
    if (!/^[0-9]{10}$/.test(mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    // Password validation
    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    // Confirm password
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Check existing account
    const existingUser = localStorage.getItem("campusUser");

    if (existingUser) {
      const user = JSON.parse(existingUser);

      if (user.email.toLowerCase() === email.trim().toLowerCase()) {
        setError("An account with this email already exists.");
        return;
      }
    }

    // Create user object
    const user = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      mobile: mobile,
      password: password,
    };

    // Save user
    localStorage.setItem("campusUser", JSON.stringify(user));

    setSuccess("Account created successfully! Redirecting to login...");

    // Go to login after 1.5 seconds
    setTimeout(() => {
      navigate("/login");
    }, 1500);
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
            🌟
          </div>

          <h1>
            Start Your
            <span> Journey!</span>
          </h1>

          <p>
            Create your CampusConnect account and start building
            your skills, discovering opportunities and planning
            your dream career.
          </p>

          <div className="auth-benefits">

            <div>
              <span>✓</span>
              <p>Create your student profile</p>
            </div>

            <div>
              <span>✓</span>
              <p>Discover career opportunities</p>
            </div>

            <div>
              <span>✓</span>
              <p>Track your learning journey</p>
            </div>

          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">

        <div className="auth-card">

          <div className="auth-card-header">

            <div className="auth-icon">
              🎓
            </div>

            <h2>Create your account</h2>

            <p>
              Join CampusConnect today
            </p>

          </div>

          <form onSubmit={handleSignup}>

            {/* NAME */}
            <div className="form-group">

              <label>Full Name</label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

            </div>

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

            {/* MOBILE */}
            <div className="form-group">

              <label>Mobile Number</label>

              <input
                type="tel"
                placeholder="Enter 10-digit mobile number"
                value={mobile}
                maxLength="10"
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  setMobile(value);
                }}
                required
              />

            </div>

            {/* PASSWORD */}
            <div className="form-group">

              <label>Password</label>

              <div className="password-box">

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>

              </div>

            </div>

            {/* CONFIRM PASSWORD */}
            <div className="form-group">

              <label>Confirm Password</label>

              <div className="password-box">

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? "🙈" : "👁️"}
                </button>

              </div>

            </div>

            {/* ERROR */}
            {error && (
              <div className="auth-error">
                ⚠️ {error}
              </div>
            )}

            {/* SUCCESS */}
            {success && (
              <div
                style={{
                  padding: "11px 13px",
                  marginBottom: "18px",
                  borderRadius: "9px",
                  color: "#067647",
                  background: "#ecfdf3",
                  border: "1px solid #abefc6",
                  fontSize: "11px",
                  fontWeight: "600",
                }}
              >
                ✅ {success}
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              className="auth-submit"
            >
              Create Account 🚀
            </button>

          </form>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <p className="auth-switch">
            Already have an account?

            <Link to="/login">
              Login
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

export default Signup;