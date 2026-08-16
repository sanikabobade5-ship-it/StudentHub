import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Dashboard() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [progress, setProgress] = useState(0);
    const [recommendation, setRecommendation] = useState("");

    useEffect(() => {
        const savedUser = localStorage.getItem("campusUser");
        const loggedIn = localStorage.getItem("isLoggedIn");

        if (!savedUser || loggedIn !== "true") {
            navigate("/login");
            return;
        }

        setUser(JSON.parse(savedUser));
    }, [navigate]);


    /* ===============================
       DYNAMIC CAREER PROGRESS
    =============================== */

    useEffect(() => {
        if (!user) return;

        let score = 0;

        if (user.name && user.email && user.mobile) {
            score += 15;
        }

        const skills = localStorage.getItem("campusSkills");

        if (skills) {
            score += 15;
        }

        const roadmap = JSON.parse(
            localStorage.getItem("roadmapCompleted") || "[]"
        );

        if (roadmap.length > 0) {
            score += Math.min(roadmap.length * 3, 20);
        }

        if (localStorage.getItem("quizResult")) {
            score += 15;
        }

        const savedJobs = JSON.parse(
            localStorage.getItem("savedJobs") || "[]"
        );

        if (savedJobs.length > 0) {
            score += 5;
        }

        if (localStorage.getItem("resumeData")) {
            score += 15;
        }

        const projects = JSON.parse(
            localStorage.getItem("campusProjects") || "[]"
        );

        if (projects.length > 0) {
            score += 15;
        }

        setProgress(Math.min(score, 100));

    }, [user]);


    /* ===============================
       SMART CAREER RECOMMENDATION
    =============================== */

    useEffect(() => {
        if (!user) return;

        const skills = localStorage.getItem("campusSkills");

        const savedJobs = JSON.parse(
            localStorage.getItem("savedJobs") || "[]"
        );

        const projects = JSON.parse(
            localStorage.getItem("campusProjects") || "[]"
        );

        const roadmap = JSON.parse(
            localStorage.getItem("roadmapCompleted") || "[]"
        );

        const hasResume = localStorage.getItem("resumeData");
        const hasQuiz = localStorage.getItem("quizResult");

        let message = "";

        if (!user.name || !user.email || !user.mobile) {

            message =
                "Complete your profile first. A complete profile will make your CampusConnect account more professional.";

        } else if (!skills) {

            message =
                "Your next step should be adding your skills. Add technical and professional skills to improve your career profile.";

        } else if (projects.length === 0) {

            message =
                "You have skills, but no projects yet. Add at least one project to showcase your practical knowledge to recruiters.";

        } else if (!hasResume) {

            message =
                "Great! You have started building your profile. Now create your resume to become application-ready.";

        } else if (!hasQuiz) {

            message =
                "Your profile is growing well. Take the Skill Quiz to understand your strengths and explore suitable career directions.";

        } else if (savedJobs.length === 0) {

            message =
                "Your profile is almost ready. Start exploring job opportunities and save internships or jobs that match your skills.";

        } else if (roadmap.length === 0) {

            message =
                "You are actively preparing for your career. Start your Career Roadmap to create a clear step-by-step career plan.";

        } else if (progress >= 80) {

            message =
                "Excellent progress! 🚀 Your profile has strong career preparation. Focus now on applying for internships and job opportunities.";

        } else {

            message =
                "You are making good progress! Keep improving your skills, projects and career activities.";

        }

        setRecommendation(message);

    }, [user, progress]);


    /* ===============================
       LOGOUT
    =============================== */

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        navigate("/login");
    };


    /* ===============================
       DELETE ACCOUNT
    =============================== */

    const handleDeleteAccount = () => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete your account? This action cannot be undone."
        );

        if (!confirmDelete) return;

        localStorage.removeItem("campusUser");
        localStorage.removeItem("isLoggedIn");

        navigate("/signup");
    };


    if (!user) {
        return null;
    }


    /* ===============================
       QUICK STATUS DATA
    =============================== */

    const skillsData = localStorage.getItem("campusSkills");

    const savedJobs = JSON.parse(
        localStorage.getItem("savedJobs") || "[]"
    );

    const projects = JSON.parse(
        localStorage.getItem("campusProjects") || "[]"
    );

    const hasResume = localStorage.getItem("resumeData");

    const hasQuiz = localStorage.getItem("quizResult");

    const roadmap = JSON.parse(
        localStorage.getItem("roadmapCompleted") || "[]"
    );


    return (

        <div className="dashboard-page">


            {/* ===============================
                DASHBOARD HEADER
            =============================== */}

            <div className="dashboard-top">

                <div>

                    <p className="dashboard-small-title">
                        STUDENT DASHBOARD
                    </p>

                    <h1>
                        Welcome back,{" "}
                        <span>{user.name}!</span> 👋
                    </h1>

                    <p className="dashboard-subtitle">
                        Manage your profile, track your progress and
                        explore your career journey.
                    </p>

                </div>


                <div className="dashboard-actions">

                    <Link
                        to="/"
                        className="dashboard-home-btn"
                    >
                        🏠 Home
                    </Link>

                    <button
                        className="dashboard-logout"
                        onClick={handleLogout}
                    >
                        🚪 Logout
                    </button>

                </div>

            </div>


            {/* ===============================
                PROFILE + CAREER READINESS
            =============================== */}

            <div className="dashboard-grid">


                {/* PROFILE */}

                <div className="dashboard-profile-card">

                    <div className="profile-avatar">

                        {user.name
                            .charAt(0)
                            .toUpperCase()}

                    </div>

                    <h2>
                        {user.name}
                    </h2>

                    <p className="profile-role">
                        Student • CampusConnect
                    </p>


                    <div className="profile-info">

                        <div>

                            <span>📧</span>

                            <p>
                                {user.email}
                            </p>

                        </div>


                        <div>

                            <span>📱</span>

                            <p>
                                {user.mobile}
                            </p>

                        </div>

                    </div>


                    <Link
                        to="/profile"
                        className="edit-profile-btn"
                    >
                        ✏️ View & Edit Profile
                    </Link>

                </div>


                {/* CAREER READINESS */}

                <div className="dashboard-progress-card">

                    <div className="card-heading">

                        <div>

                            <p>
                                YOUR PROGRESS
                            </p>

                            <h3>
                                Career Readiness
                            </h3>

                        </div>


                        <strong>
                            {progress}%
                        </strong>

                    </div>


                    <div className="dashboard-progress-bar">

                        <span
                            style={{
                                width: `${progress}%`
                            }}
                        ></span>

                    </div>


                    <p className="progress-text">

                        {progress >= 80
                            ? "Excellent! You are well prepared for your career. 🚀"
                            : progress >= 50
                                ? "Great progress! Keep learning and building your skills. 💪"
                                : "Keep going! Complete more activities to improve your career readiness. 🌱"}

                    </p>


                    <div className="dashboard-mini-stats">

                        <div>

                            <strong>
                                08
                            </strong>

                            <span>
                                Skills
                            </span>

                        </div>


                        <div>

                            <strong>
                                12
                            </strong>

                            <span>
                                Courses
                            </span>

                        </div>


                        <div>

                            <strong>
                                {projects.length}
                            </strong>

                            <span>
                                Projects
                            </span>

                        </div>

                    </div>

                </div>

            </div>


            {/* ===============================
                CAREER JOURNEY
            =============================== */}

            <section className="dashboard-section">


                <div className="dashboard-section-heading">

                    <p>
                        EXPLORE
                    </p>

                    <h2>
                        Your Career <span>Journey</span>
                    </h2>

                </div>


                <div className="dashboard-feature-grid">


                    {/* SKILLS */}

                    <div className="dashboard-feature-card">

                        <div>
                            💻
                        </div>

                        <h3>
                            My Skills
                        </h3>

                        <p>
                            Track your technical and professional skills.
                        </p>

                        <Link to="/skills">
                            Explore Skills →
                        </Link>

                    </div>


                    {/* ROADMAP */}

                    <div className="dashboard-feature-card">

                        <div>
                            🗺️
                        </div>

                        <h3>
                            Career Roadmap
                        </h3>

                        <p>
                            Follow a step-by-step path towards your
                            dream career.
                        </p>

                        <Link to="/roadmap">
                            View Roadmap →
                        </Link>

                    </div>


                    {/* JOBS */}

                    <div className="dashboard-feature-card">

                        <div>
                            💼
                        </div>

                        <h3>
                            Job Opportunities
                        </h3>

                        <p>
                            Discover internships and job opportunities.
                        </p>

                        <Link to="/jobs">
                            Find Jobs →
                        </Link>

                    </div>


                    {/* SAVED JOBS */}

                    <div className="dashboard-feature-card">

                        <div>
                            🔖
                        </div>

                        <h3>
                            Saved Jobs
                        </h3>

                        <p>
                            View the jobs and internships you saved for later.
                        </p>

                        <Link to="/saved-jobs">
                            View Saved Jobs →
                        </Link>

                    </div>


                    {/* SKILL QUIZ */}

                    <div className="dashboard-feature-card">

                        <div>
                            🎯
                        </div>

                        <h3>
                            Skill Quiz
                        </h3>

                        <p>
                            Take a quick quiz to discover your strengths
                            and find a suitable career direction.
                        </p>

                        <Link to="/quiz">
                            Take Quiz →
                        </Link>

                    </div>


                    {/* LEARNING HUB */}

                    <div className="dashboard-feature-card">

                        <div>
                            📚
                        </div>

                        <h3>
                            Learning Hub
                        </h3>

                        <p>
                            Improve your knowledge with useful learning
                            resources.
                        </p>

                        <Link to="/courses">
                            Start Learning →
                        </Link>

                    </div>


                    {/* PROJECTS */}

                    <div className="dashboard-feature-card">

                        <div>
                            🚀
                        </div>

                        <h3>
                            My Projects
                        </h3>

                        <p>
                            Create, manage and showcase your academic
                            and personal projects.
                        </p>

                        <Link to="/projects">
                            View Projects →
                        </Link>

                    </div>


                    {/* RESUME */}

                    <div className="dashboard-feature-card">

                        <div>
                            📄
                        </div>

                        <h3>
                            Resume Builder
                        </h3>

                        <p>
                            Create a professional resume with your skills,
                            education and projects.
                        </p>

                        <Link to="/resume">
                            Build Resume →
                        </Link>

                    </div>

                </div>

            </section>


            {/* ===============================
                CAREER QUICK STATUS
            =============================== */}

            <section className="career-status-section">


                <div className="career-status-heading">

                    <div>

                        <p>
                            YOUR ACTIVITY
                        </p>

                        <h2>
                            Career <span>Quick Status</span>
                        </h2>

                        <p>
                            A quick overview of your current career activities.
                        </p>

                    </div>


                    <div className="career-status-icon">
                        📊
                    </div>

                </div>


                <div className="career-status-grid">


                    {/* SKILLS */}

                    <div className="career-status-card">

                        <div className="status-icon">
                            💻
                        </div>

                        <div>

                            <h3>
                                Skills
                            </h3>

                            <strong>
                                {skillsData
                                    ? "Added"
                                    : "Not Added"}
                            </strong>

                            <p>
                                {skillsData
                                    ? "Your skills profile is available."
                                    : "Add your skills to improve your profile."}
                            </p>

                        </div>

                    </div>


                    {/* ROADMAP */}

                    <div className="career-status-card">

                        <div className="status-icon">
                            🗺️
                        </div>

                        <div>

                            <h3>
                                Roadmap
                            </h3>

                            <strong>
                                {roadmap.length} Steps
                            </strong>

                            <p>
                                {roadmap.length > 0
                                    ? "You have started your career roadmap."
                                    : "Start your roadmap to track your career path."}
                            </p>

                        </div>

                    </div>


                    {/* SAVED JOBS */}

                    <div className="career-status-card">

                        <div className="status-icon">
                            🔖
                        </div>

                        <div>

                            <h3>
                                Saved Jobs
                            </h3>

                            <strong>
                                {savedJobs.length}
                            </strong>

                            <p>
                                {savedJobs.length > 0
                                    ? "Jobs saved for later."
                                    : "Save interesting jobs for later."}
                            </p>

                        </div>

                    </div>


                    {/* PROJECTS */}

                    <div className="career-status-card">

                        <div className="status-icon">
                            🚀
                        </div>

                        <div>

                            <h3>
                                Projects
                            </h3>

                            <strong>
                                {projects.length}
                            </strong>

                            <p>
                                {projects.length > 0
                                    ? "Projects added to your portfolio."
                                    : "Add projects to showcase your work."}
                            </p>

                        </div>

                    </div>


                    {/* QUIZ */}

                    <div className="career-status-card">

                        <div className="status-icon">
                            🎯
                        </div>

                        <div>

                            <h3>
                                Skill Quiz
                            </h3>

                            <strong>
                                {hasQuiz
                                    ? "Completed"
                                    : "Pending"}
                            </strong>

                            <p>
                                {hasQuiz
                                    ? "Your skill quiz result is available."
                                    : "Take the quiz to understand your strengths."}
                            </p>

                        </div>

                    </div>


                    {/* RESUME */}

                    <div className="career-status-card">

                        <div className="status-icon">
                            📄
                        </div>

                        <div>

                            <h3>
                                Resume
                            </h3>

                            <strong>
                                {hasResume
                                    ? "Created"
                                    : "Not Created"}
                            </strong>

                            <p>
                                {hasResume
                                    ? "Your resume information is saved."
                                    : "Create your resume to prepare for opportunities."}
                            </p>

                        </div>

                    </div>

                </div>

                
                {/* APPLICATION TRACKING */}

                <div className="quick-status-card">

                    <div className="quick-status-icon">
                        📋
                    </div>

                    <div>
                        <small>
                            APPLICATIONS
                        </small>

                        <strong>
                            {JSON.parse(
                                localStorage.getItem("campusApplications") || "[]"
                            ).length} Applied
                        </strong>
                    </div>

                    <Link to="/applications">
                        Track Applications →
                    </Link>

                </div>
                



                {/* ===============================
                    SMART CAREER ASSISTANT
                =============================== */}

                <div className="smart-career-card">

                    <div className="smart-career-icon">
                        🤖
                    </div>


                    <div className="smart-career-content">

                        <p className="smart-label">
                            SMART CAREER ASSISTANT
                        </p>

                        <h3>
                            Recommended Next Step
                        </h3>

                        <p>
                            {recommendation}
                        </p>

                    </div>

                </div>

            </section>


            {/* ===============================
                DELETE ACCOUNT
            =============================== */}

            <section className="danger-zone">

                <div>

                    <p className="danger-label">
                        ACCOUNT SETTINGS
                    </p>

                    <h3>
                        Delete your account
                    </h3>

                    <p>
                        Permanently remove your CampusConnect account
                        and saved information from this browser.
                    </p>

                </div>


                <button
                    className="delete-account-btn"
                    onClick={handleDeleteAccount}
                >
                    🗑️ Delete Account
                </button>

            </section>

        </div>
    );
}

export default Dashboard;