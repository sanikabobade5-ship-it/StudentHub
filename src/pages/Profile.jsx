import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  const [skills, setSkills] = useState(8);
  const [courses, setCourses] = useState(12);
  const [projects, setProjects] = useState(5);

  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("campusUser");
    const loggedIn = localStorage.getItem("isLoggedIn");

    if (!savedUser || loggedIn !== "true") {
      navigate("/login");
      return;
    }

    const parsedUser = JSON.parse(savedUser);

    setUser(parsedUser);

    setName(parsedUser.name || "");
    setEmail(parsedUser.email || "");
    setMobile(parsedUser.mobile || "");

    setSkills(parsedUser.skills ?? 8);
    setCourses(parsedUser.courses ?? 12);
    setProjects(parsedUser.projects ?? 5);
  }, [navigate]);

  const handleSave = (e) => {
    e.preventDefault();

    setMessage("");

    if (name.trim().length < 2) {
      setMessage("Please enter a valid name.");
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    const updatedUser = {
      ...user,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      mobile,
      skills,
      courses,
      projects,
    };

    localStorage.setItem(
      "campusUser",
      JSON.stringify(updatedUser)
    );

    setUser(updatedUser);
    setIsEditing(false);
    setMessage("Profile updated successfully! ✅");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  const handleCancel = () => {
    setName(user.name || "");
    setMobile(user.mobile || "");

    setSkills(user.skills ?? 8);
    setCourses(user.courses ?? 12);
    setProjects(user.projects ?? 5);

    setIsEditing(false);
    setMessage("");
  };

  if (!user) {
    return null;
  }

  return (
    <div className="profile-page">

      {/* TOP */}
      <div className="profile-top">

        <div>
          <p className="profile-small-title">
            STUDENT PROFILE
          </p>

          <h1>
            My <span>Profile</span> 👤
          </h1>

          <p>
            Manage your personal information and learning progress.
          </p>
        </div>

        <Link
          to="/dashboard"
          className="profile-back-btn"
        >
          ← Dashboard
        </Link>

      </div>

      {/* CONTENT */}
      <div className="profile-container">

        {/* LEFT CARD */}
        <div className="profile-main-card">

          <div className="profile-big-avatar">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <h2>{user.name}</h2>

          <p className="profile-student">
            🎓 Student • CampusConnect
          </p>

          <div className="profile-divider"></div>

          {/* STATS */}
          <div className="profile-stat-row">

            <div>
              <strong>{skills}</strong>
              <span>Skills</span>
            </div>

            <div>
              <strong>{courses}</strong>
              <span>Courses</span>
            </div>

            <div>
              <strong>{projects}</strong>
              <span>Projects</span>
            </div>

          </div>

        </div>

        {/* RIGHT CARD */}
        <div className="profile-edit-card">

          <div className="profile-card-heading">

            <div>
              <p>ACCOUNT INFORMATION</p>

              <h2>
                Personal Details
              </h2>
            </div>

            {!isEditing && (
              <button
                className="profile-edit-btn"
                onClick={() => setIsEditing(true)}
              >
                ✏️ Edit
              </button>
            )}

          </div>

          {message && (
            <div className="profile-message">
              {message}
            </div>
          )}

          <form onSubmit={handleSave}>

            {/* NAME */}
            <div className="profile-form-group">

              <label>
                Full Name
              </label>

              <div className="profile-input-box">

                <span>👤</span>

                <input
                  type="text"
                  value={name}
                  disabled={!isEditing}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                />

              </div>

            </div>

            {/* EMAIL */}
            <div className="profile-form-group">

              <label>
                Email Address
              </label>

              <div className="profile-input-box">

                <span>📧</span>

                <input
                  type="email"
                  value={email}
                  disabled
                />

              </div>

              <small>
                Email cannot be changed.
              </small>

            </div>

            {/* MOBILE */}
            <div className="profile-form-group">

              <label>
                Mobile Number
              </label>

              <div className="profile-input-box">

                <span>📱</span>

                <input
                  type="tel"
                  value={mobile}
                  maxLength="10"
                  disabled={!isEditing}
                  onChange={(e) => {
                    const value =
                      e.target.value.replace(/\D/g, "");

                    setMobile(value);
                  }}
                />

              </div>

            </div>

            {/* =====================================
                PROGRESS DETAILS
            ===================================== */}

            <div className="profile-progress-heading">
              Learning Progress
            </div>

            {/* SKILLS */}
            <div className="profile-form-group">

              <label>
                🛠️ Skills Completed
              </label>

              <div className="profile-number-box">

                <input
                  type="number"
                  min="0"
                  value={skills}
                  disabled={!isEditing}
                  onChange={(e) =>
                    setSkills(Number(e.target.value))
                  }
                />

                <span>
                  Skills
                </span>

              </div>

            </div>

            {/* COURSES */}
            <div className="profile-form-group">

              <label>
                📚 Courses Completed
              </label>

              <div className="profile-number-box">

                <input
                  type="number"
                  min="0"
                  value={courses}
                  disabled={!isEditing}
                  onChange={(e) =>
                    setCourses(Number(e.target.value))
                  }
                />

                <span>
                  Courses
                </span>

              </div>

            </div>

            {/* PROJECTS */}
            <div className="profile-form-group">

              <label>
                🚀 Projects Completed
              </label>

              <div className="profile-number-box">

                <input
                  type="number"
                  min="0"
                  value={projects}
                  disabled={!isEditing}
                  onChange={(e) =>
                    setProjects(Number(e.target.value))
                  }
                />

                <span>
                  Projects
                </span>

              </div>

            </div>

            {/* BUTTONS */}
            {isEditing && (
              <div className="profile-form-actions">

                <button
                  type="button"
                  className="profile-cancel-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="profile-save-btn"
                >
                  💾 Save Changes
                </button>

              </div>
            )}

          </form>

        </div>

      </div>

    </div>
  );
}

export default Profile;