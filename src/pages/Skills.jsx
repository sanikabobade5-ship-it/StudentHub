import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Skills() {
  const navigate = useNavigate();

  const defaultSkills = [
    { id: 1, name: "HTML", level: 85, icon: "🌐", color: "#f97316" },
    { id: 2, name: "CSS", level: 78, icon: "🎨", color: "#3b82f6" },
    { id: 3, name: "JavaScript", level: 70, icon: "⚡", color: "#eab308" },
    { id: 4, name: "React", level: 65, icon: "⚛️", color: "#06b6d4" },
    { id: 5, name: "Python", level: 60, icon: "🐍", color: "#22c55e" },
    { id: 6, name: "Git & GitHub", level: 55, icon: "🔧", color: "#ef4444" },
  ];

  const [skills, setSkills] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [skillName, setSkillName] = useState("");
  const [skillLevel, setSkillLevel] = useState(50);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");

    if (loggedIn !== "true") {
      navigate("/login");
      return;
    }

    const savedSkills = localStorage.getItem("campusSkills");

    if (savedSkills) {
      setSkills(JSON.parse(savedSkills));
    } else {
      setSkills(defaultSkills);
      localStorage.setItem(
        "campusSkills",
        JSON.stringify(defaultSkills)
      );
    }
  }, [navigate]);

  const saveSkills = (updatedSkills) => {
    setSkills(updatedSkills);

    localStorage.setItem(
      "campusSkills",
      JSON.stringify(updatedSkills)
    );
  };

  const addSkill = (e) => {
    e.preventDefault();

    if (!skillName.trim()) {
      return;
    }

    const newSkill = {
      id: Date.now(),
      name: skillName.trim(),
      level: Number(skillLevel),
      icon: "💡",
      color: "#6759ee",
    };

    saveSkills([...skills, newSkill]);

    setSkillName("");
    setSkillLevel(50);
    setShowForm(false);
  };

  const deleteSkill = (id) => {
    const updatedSkills = skills.filter(
      (skill) => skill.id !== id
    );

    saveSkills(updatedSkills);
  };

  const updateLevel = (id, value) => {
    const updatedSkills = skills.map((skill) =>
      skill.id === id
        ? {
            ...skill,
            level: Number(value),
          }
        : skill
    );

    saveSkills(updatedSkills);
  };

  const averageLevel =
    skills.length > 0
      ? Math.round(
          skills.reduce(
            (total, skill) => total + Number(skill.level),
            0
          ) / skills.length
        )
      : 0;

  return (
    <div className="skills-page">

      {/* HEADER */}

      <div className="skills-top">

        <div>
          <p className="skills-small-title">
            MY SKILLS
          </p>

          <h1>
            Build Your <span>Skills</span> 🚀
          </h1>

          <p>
            Track your technical skills and improve your
            career readiness step by step.
          </p>
        </div>

        <Link
          to="/dashboard"
          className="skills-back-btn"
        >
          ← Dashboard
        </Link>

      </div>

      {/* SUMMARY */}

      <div className="skills-summary">

        <div className="skills-summary-card">
          <div className="skills-summary-icon">
            🛠️
          </div>

          <div>
            <strong>{skills.length}</strong>
            <span>Total Skills</span>
          </div>
        </div>

        <div className="skills-summary-card">
          <div className="skills-summary-icon purple">
            📈
          </div>

          <div>
            <strong>{averageLevel}%</strong>
            <span>Average Level</span>
          </div>
        </div>

        <div className="skills-summary-card">
          <div className="skills-summary-icon green">
            🏆
          </div>

          <div>
            <strong>
              {skills.filter((skill) => skill.level >= 80).length}
            </strong>

            <span>Advanced Skills</span>
          </div>
        </div>

      </div>

      {/* SKILLS HEADER */}

      <div className="skills-section-heading">

        <div>
          <p>YOUR SKILLS</p>
          <h2>Skill Progress</h2>
        </div>

        <button
          className="add-skill-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "✕ Close" : "＋ Add Skill"}
        </button>

      </div>

      {/* ADD FORM */}

      {showForm && (
        <form
          className="add-skill-form"
          onSubmit={addSkill}
        >

          <div className="skill-input-group">

            <label>Skill Name</label>

            <input
              type="text"
              placeholder="e.g. Java, Node.js, SQL"
              value={skillName}
              onChange={(e) =>
                setSkillName(e.target.value)
              }
              required
            />

          </div>

          <div className="skill-input-group">

            <label>Skill Level: {skillLevel}%</label>

            <input
              type="range"
              min="0"
              max="100"
              value={skillLevel}
              onChange={(e) =>
                setSkillLevel(e.target.value)
              }
            />

          </div>

          <button
            type="submit"
            className="save-skill-btn"
          >
            💾 Add Skill
          </button>

        </form>
      )}

      {/* SKILLS GRID */}

      <div className="skills-grid">

        {skills.map((skill) => (
          <div
            className="skill-card"
            key={skill.id}
          >

            <div className="skill-card-top">

              <div
                className="skill-icon"
                style={{
                  background: `${skill.color}18`,
                }}
              >
                {skill.icon}
              </div>

              <button
                className="delete-skill-btn"
                onClick={() =>
                  deleteSkill(skill.id)
                }
                title="Delete skill"
              >
                🗑️
              </button>

            </div>

            <div className="skill-name-row">

              <h3>{skill.name}</h3>

              <strong>
                {skill.level}%
              </strong>

            </div>

            <div className="skill-progress">

              <div
                style={{
                  width: `${skill.level}%`,
                  background: skill.color,
                }}
              ></div>

            </div>

            <div className="skill-level-control">

              <span>Update progress</span>

              <input
                type="range"
                min="0"
                max="100"
                value={skill.level}
                onChange={(e) =>
                  updateLevel(
                    skill.id,
                    e.target.value
                  )
                }
              />

            </div>

            <div className="skill-status">

              {skill.level >= 80
                ? "🏆 Advanced"
                : skill.level >= 60
                ? "🔥 Intermediate"
                : "🌱 Beginner"}

            </div>

          </div>
        ))}

      </div>

      {skills.length === 0 && (
        <div className="no-skills">
          <div>🛠️</div>

          <h3>No skills added yet</h3>

          <p>
            Click "Add Skill" to start building your
            skill profile.
          </p>
        </div>
      )}

    </div>
  );
}

export default Skills;