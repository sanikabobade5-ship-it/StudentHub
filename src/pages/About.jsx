import { Link } from "react-router-dom";

function About() {
    return (
        <div className="about-page">

            {/* HEADER */}
            <section className="about-hero">

                <div className="about-hero-content">

                    <p className="about-small-title">
                        ABOUT CAMPUSCONNECT
                    </p>

                    <h1>
                        Build Your <span>Future</span> With Confidence 🚀
                    </h1>

                    <p>
                        CampusConnect is a student-focused career platform
                        designed to help students discover their skills,
                        explore career opportunities and prepare for their
                        professional journey.
                    </p>

                    <div className="about-hero-buttons">

                        <Link
                            to="/dashboard"
                            className="about-primary-btn"
                        >
                            Go to Dashboard →
                        </Link>

                        <Link
                            to="/contact"
                            className="about-secondary-btn"
                        >
                            Contact Us
                        </Link>

                    </div>

                </div>

                <div className="about-hero-card">

                    <div className="about-big-icon">
                        🎓
                    </div>

                    <h3>
                        Your Career. Your Journey.
                    </h3>

                    <p>
                        Learn • Build • Prepare • Grow
                    </p>

                </div>

            </section>


            {/* FEATURES */}
            <section className="about-features">

                <div className="about-section-heading">

                    <p>
                        WHAT WE OFFER
                    </p>

                    <h2>
                        Everything You Need to <span>Grow</span>
                    </h2>

                </div>


                <div className="about-feature-grid">

                    <div className="about-feature-card">
                        <div>🎯</div>
                        <h3>Skill Assessment</h3>
                        <p>
                            Discover your interests and identify career
                            paths that match your strengths.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <div>🗺️</div>
                        <h3>Career Roadmap</h3>
                        <p>
                            Follow a clear step-by-step roadmap to prepare
                            for your desired career.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <div>💼</div>
                        <h3>Job Opportunities</h3>
                        <p>
                            Explore internships and job opportunities based
                            on your skills and interests.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <div>📄</div>
                        <h3>Resume Builder</h3>
                        <p>
                            Create a professional resume and showcase your
                            skills, projects and achievements.
                        </p>
                    </div>

                </div>

            </section>


            {/* WHY CAMPUSCONNECT */}
            <section className="about-why">

                <div className="about-why-card">

                    <div className="about-why-icon">
                        💡
                    </div>

                    <div>

                        <p className="about-section-label">
                            WHY CAMPUSCONNECT?
                        </p>

                        <h2>
                            One Platform for Your Career Journey
                        </h2>

                        <p>
                            From discovering your skills to building your
                            resume and finding job opportunities,
                            CampusConnect brings important career preparation
                            resources together in one simple platform.
                        </p>

                        <div className="about-points">

                            <span>✓ Student Friendly</span>
                            <span>✓ Easy to Use</span>
                            <span>✓ Career Focused</span>
                            <span>✓ Mobile Responsive</span>

                        </div>

                    </div>

                </div>

            </section>


            {/* CTA */}
            <section className="about-cta">

                <h2>
                    Ready to Start Your Career Journey?
                </h2>

                <p>
                    Take the first step towards building your future today.
                </p>

                <Link
                    to="/dashboard"
                    className="about-primary-btn"
                >
                    Start Your Journey 🚀
                </Link>

            </section>


            {/* BACK */}
            <div className="about-back">

                <Link to="/">
                    ← Back to Home
                </Link>

            </div>

        </div>
    );
}

export default About;