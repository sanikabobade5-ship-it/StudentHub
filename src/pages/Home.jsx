import { Link } from "react-router-dom";

function Home() {
  const features = [
    {
      icon: "💼",
      title: "Jobs & Internships",
      text: "Discover internships and job opportunities that match your skills.",
      link: "/jobs",
    },
    {
      icon: "🧠",
      title: "Skill Development",
      text: "Build industry-ready skills and improve your career opportunities.",
      link: "/skills",
    },
    {
      icon: "🛣️",
      title: "Career Roadmap",
      text: "Follow a clear learning path from beginner to job-ready professional.",
      link: "/roadmap",
    },
    {
      icon: "📄",
      title: "Resume Builder",
      text: "Create a professional resume and present your skills confidently.",
      link: "/resume",
    },
    {
      icon: "🧪",
      title: "Skill Quiz",
      text: "Test your knowledge and discover areas where you can improve.",
      link: "/quiz",
    },
    {
      icon: "🚀",
      title: "Student Projects",
      text: "Showcase your projects and build an impressive student portfolio.",
      link: "/projects",
    },
  ];

  const stats = [
    { number: "10K+", label: "Students" },
    { number: "500+", label: "Opportunities" },
    { number: "100+", label: "Skills" },
    { number: "50+", label: "Companies" },
  ];

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">

          <div className="hero-badge">
            ✨ Your journey to success starts here
          </div>

          <h1>
            Build Your Future.
            <span> Connect Your Dreams.</span>
          </h1>

          <p>
            CampusConnect is a student-focused platform where you can
            discover jobs, develop skills, explore career paths and
            showcase your projects — all in one place.
          </p>

          <div className="hero-buttons">
            <Link to="/signup" className="hero-primary-btn">
              Start Your Journey 🚀
            </Link>

            <Link to="/jobs" className="hero-secondary-btn">
              Explore Opportunities →
            </Link>
          </div>

          <div className="hero-trust">
            <span>✓ Student Friendly</span>
            <span>✓ Career Focused</span>
            <span>✓ Easy to Use</span>
          </div>

        </div>

        {/* HERO CARD */}
        <div className="hero-visual">

          <div className="floating-card card-one">
            <span>💼</span>
            <div>
              <strong>New Opportunity</strong>
              <small>Frontend Developer</small>
            </div>
          </div>

          <div className="hero-main-card">

            <div className="student-avatar">
              🎓
            </div>

            <h3>Student Dashboard</h3>

            <p>Track your career journey</p>

            <div className="progress-box">
              <div className="progress-top">
                <span>Career Progress</span>
                <strong>78%</strong>
              </div>

              <div className="progress-bar">
                <div></div>
              </div>
            </div>

            <div className="mini-stats">
              <div>
                <strong>12</strong>
                <span>Skills</span>
              </div>

              <div>
                <strong>08</strong>
                <span>Projects</span>
              </div>

              <div>
                <strong>24</strong>
                <span>Applications</span>
              </div>
            </div>

          </div>

          <div className="floating-card card-two">
            <span>🎯</span>
            <div>
              <strong>Career Goal</strong>
              <small>Software Developer</small>
            </div>
          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="stats-container">

          {stats.map((stat, index) => (
            <div className="stat-item" key={index}>
              <h2>{stat.number}</h2>
              <p>{stat.label}</p>
            </div>
          ))}

        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section">

        <div className="section-heading">

          <span className="small-heading">
            ✨ EVERYTHING YOU NEED
          </span>

          <h2>
            One Platform.
            <span> Endless Possibilities.</span>
          </h2>

          <p>
            Everything a student needs to learn, grow, connect and
            prepare for a successful career.
          </p>

        </div>

        <div className="features-grid">

          {features.map((feature, index) => (
            <div
              className="feature-card"
              key={index}
              style={{ animationDelay: `${index * 0.1}s` }}
            >

              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.text}</p>

              <Link to={feature.link}>
                Explore →
              </Link>

            </div>
          ))}

        </div>

      </section>

      {/* WHY CAMPUSCONNECT */}
      <section className="why-section">

        <div className="why-content">

          <span className="small-heading">
            💜 WHY CAMPUSCONNECT?
          </span>

          <h2>
            Turn your student journey into a
            <span> career journey.</span>
          </h2>

          <p>
            We bring learning, opportunities and career preparation
            together so students can focus on what really matters —
            building their future.
          </p>

          <div className="why-list">

            <div>
              <span>✓</span>
              <p>
                <strong>Discover Opportunities</strong>
                <br />
                Find jobs and internships suitable for your profile.
              </p>
            </div>

            <div>
              <span>✓</span>
              <p>
                <strong>Build Industry Skills</strong>
                <br />
                Learn the skills companies actually look for.
              </p>
            </div>

            <div>
              <span>✓</span>
              <p>
                <strong>Showcase Your Work</strong>
                <br />
                Create projects and build a strong portfolio.
              </p>
            </div>

          </div>

          <Link to="/signup" className="why-btn">
            Create Your Profile →
          </Link>

        </div>

        <div className="why-visual">

          <div className="achievement-card">

            <div className="achievement-icon">
              🏆
            </div>

            <h3>Career Ready</h3>

            <p>
              Complete your profile and start your journey.
            </p>

            <div className="achievement-progress">
              <span></span>
            </div>

            <strong>78% Complete</strong>

          </div>

          <div className="success-bubble">
            🎯 Goal Achieved!
          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="cta-section">

        <div className="cta-content">

          <div className="cta-icon">
            🚀
          </div>

          <h2>
            Ready to build your future?
          </h2>

          <p>
            Join CampusConnect and take the next step toward your
            dream career.
          </p>

          <Link to="/signup" className="cta-btn">
            Get Started — It's Free →
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;