import { useState } from "react";
import { Link } from "react-router-dom";

const roadmapSteps = [
  {
    number: "01",
    icon: "🎯",
    title: "Choose Your Goal",
    description:
      "Decide which career path you want to follow based on your interests and strengths.",
    skills: ["Career Goal", "Self Assessment", "Planning"],
  },
  {
    number: "02",
    icon: "📚",
    title: "Build Fundamentals",
    description:
      "Learn the core concepts and technologies required for your selected career path.",
    skills: ["HTML", "CSS", "JavaScript", "Programming"],
  },
  {
    number: "03",
    icon: "💻",
    title: "Develop Your Skills",
    description:
      "Practice regularly and improve your technical skills through hands-on learning.",
    skills: ["React", "Git", "Projects", "Problem Solving"],
  },
  {
    number: "04",
    icon: "🚀",
    title: "Build Projects",
    description:
      "Create practical projects to demonstrate your knowledge and strengthen your portfolio.",
    skills: ["Portfolio", "Real Projects", "GitHub"],
  },
  {
    number: "05",
    icon: "📄",
    title: "Prepare Your Resume",
    description:
      "Create a professional resume highlighting your skills, projects and achievements.",
    skills: ["Resume", "LinkedIn", "Portfolio"],
  },
  {
    number: "06",
    icon: "🎤",
    title: "Prepare for Interviews",
    description:
      "Practice technical questions, aptitude tests and communication skills before interviews.",
    skills: ["Aptitude", "Technical", "HR", "Communication"],
  },
  {
    number: "07",
    icon: "💼",
    title: "Apply for Opportunities",
    description:
      "Start applying for internships and jobs that match your skills and career goals.",
    skills: ["Internships", "Jobs", "Applications"],
  },
  {
    number: "08",
    icon: "🏆",
    title: "Start Your Career",
    description:
      "Keep learning, gain experience and take the next step towards your dream career.",
    skills: ["Growth", "Experience", "Continuous Learning"],
  },
];

function Roadmap() {
  const [completed, setCompleted] = useState(() => {
    const saved = localStorage.getItem("roadmapCompleted");
    return saved ? JSON.parse(saved) : [];
  });

  /* ==============================
     ROADMAP STEP TOGGLE
  ============================== */

  const toggleStep = (number) => {
    const step = roadmapSteps.find(
      (item) => item.number === number
    );

    if (!step) return;

    const isAlreadyCompleted = completed.includes(number);

    /* ==============================
       UNMARK COMPLETED
    ============================== */

    if (isAlreadyCompleted) {
      const updated = completed.filter(
        (item) => item !== number
      );

      setCompleted(updated);

      localStorage.setItem(
        "roadmapCompleted",
        JSON.stringify(updated)
      );

      return;
    }

    /* ==============================
       MARK AS COMPLETED
    ============================== */

    const updated = [...completed, number];

    setCompleted(updated);

    localStorage.setItem(
      "roadmapCompleted",
      JSON.stringify(updated)
    );

    /* ==============================
       CREATE NOTIFICATION
    ============================== */

    const existingNotifications = JSON.parse(
      localStorage.getItem("campusNotifications") || "[]"
    );

    const newNotification = {
      id: Date.now(),
      title: "Roadmap Step Completed",
      message: `${step.title} has been completed successfully.`,
      type: "roadmap",
      icon: "🗺️",
      time: "Just now",
      read: false,
    };

    const updatedNotifications = [
      newNotification,
      ...existingNotifications,
    ];

    localStorage.setItem(
      "campusNotifications",
      JSON.stringify(updatedNotifications)
    );

    /* ==============================
       NOTIFICATION EVENT
       Header/Bell ला लगेच update करण्यासाठी
    ============================== */

    window.dispatchEvent(
      new Event("notificationsUpdated")
    );
  };

  const progress = Math.round(
    (completed.length / roadmapSteps.length) * 100
  );

  return (
    <div className="roadmap-page">

      {/* HEADER */}

      <div className="roadmap-top">

        <div>

          <p className="roadmap-small-title">
            CAREER PLANNING
          </p>

          <h1>
            Your Career <span>Roadmap</span> 🗺️
          </h1>

          <p className="roadmap-subtitle">
            Follow a clear step-by-step path to build your skills,
            prepare for opportunities and achieve your career goals.
          </p>

        </div>

        <Link
          to="/dashboard"
          className="roadmap-back-btn"
        >
          ← Back to Dashboard
        </Link>

      </div>


      {/* PROGRESS CARD */}

      <div className="roadmap-progress-card">

        <div className="roadmap-progress-info">

          <div>

            <p>YOUR PROGRESS</p>

            <h2>
              Career Preparation
            </h2>

          </div>

          <strong>
            {progress}%
          </strong>

        </div>

        <div className="roadmap-progress-bar">

          <span
            style={{ width: `${progress}%` }}
          ></span>

        </div>

        <p className="roadmap-progress-text">

          {completed.length} of {roadmapSteps.length} steps completed

        </p>

      </div>


      {/* ROADMAP */}

      <section className="roadmap-section">

        <div className="roadmap-section-heading">

          <p>
            STEP BY STEP
          </p>

          <h2>
            Build Your <span>Career</span>
          </h2>

        </div>


        <div className="roadmap-list">

          {roadmapSteps.map((step, index) => {

            const isCompleted =
              completed.includes(step.number);

            return (

              <div
                className={`roadmap-step ${
                  isCompleted
                    ? "roadmap-completed"
                    : ""
                }`}
                key={step.number}
              >

                {/* TIMELINE */}

                <div className="roadmap-timeline">

                  <div className="roadmap-number">

                    {isCompleted
                      ? "✓"
                      : step.number}

                  </div>

                  {index !== roadmapSteps.length - 1 && (

                    <div className="roadmap-line"></div>

                  )}

                </div>


                {/* CARD */}

                <div className="roadmap-card">

                  <div className="roadmap-card-top">

                    <div className="roadmap-icon">
                      {step.icon}
                    </div>

                    <span className="roadmap-step-label">
                      STEP {step.number}
                    </span>

                  </div>


                  <h3>
                    {step.title}
                  </h3>

                  <p>
                    {step.description}
                  </p>


                  <div className="roadmap-skills">

                    {step.skills.map((skill) => (

                      <span key={skill}>
                        {skill}
                      </span>

                    ))}

                  </div>


                  <button
                    className="roadmap-complete-btn"
                    onClick={() =>
                      toggleStep(step.number)
                    }
                  >

                    {isCompleted
                      ? "✓ Completed"
                      : "Mark as Completed →"}

                  </button>

                </div>

              </div>

            );

          })}

        </div>

      </section>


      {/* FINAL MESSAGE */}

      <div className="roadmap-final-card">

        <div>
          🏆
        </div>

        <div>

          <h3>
            Keep Moving Forward!
          </h3>

          <p>
            Every skill you learn brings you one step closer
            to your dream career.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Roadmap;