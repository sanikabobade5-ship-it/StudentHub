import { Link } from "react-router-dom";
import { useState } from "react";

const allJobs = [
    {
        id: 1,
        title: "Frontend Developer Intern",
        company: "Tech Solutions",
        type: "Internship",
        location: "Remote",
        salary: "₹15,000 / month",
        skills: ["HTML", "CSS", "JavaScript", "React"],
        icon: "💻",
    },
    {
        id: 2,
        title: "React Developer",
        company: "Digital Labs",
        type: "Full Time",
        location: "Pune",
        salary: "₹5–7 LPA",
        skills: ["React", "JavaScript", "Git"],
        icon: "📱",
    },
    {
        id: 3,
        title: "UI/UX Designer",
        company: "Creative Studio",
        type: "Internship",
        location: "Mumbai",
        salary: "₹18,000 / month",
        skills: ["Figma", "UI Design", "Prototyping"],
        icon: "🎨",
    },
    {
        id: 4,
        title: "Python Developer",
        company: "CodeWorks",
        type: "Full Time",
        location: "Bangalore",
        salary: "₹6–8 LPA",
        skills: ["Python", "Django", "SQL"],
        icon: "🐍",
    },
    {
        id: 5,
        title: "Web Developer Intern",
        company: "Startup Hub",
        type: "Internship",
        location: "Remote",
        salary: "₹12,000 / month",
        skills: ["HTML", "CSS", "JavaScript"],
        icon: "🌐",
    },
    {
        id: 6,
        title: "Software Developer",
        company: "NextGen Technologies",
        type: "Full Time",
        location: "Hyderabad",
        salary: "₹7–10 LPA",
        skills: ["Java", "React", "SQL"],
        icon: "💼",
    },
];

function SavedJobs() {

    const [savedJobs, setSavedJobs] = useState(() => {
        const saved = localStorage.getItem("savedJobs");
        return saved ? JSON.parse(saved) : [];
    });

    const [selectedJob, setSelectedJob] = useState(null);

    const [appliedJobs, setAppliedJobs] = useState([]);

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        resume: "",
        message: "",
    });


    /* GET ONLY SAVED JOBS */

    const savedJobList = allJobs.filter((job) =>
        savedJobs.includes(job.id)
    );


    /* REMOVE SAVED JOB */

    const removeSavedJob = (id) => {

        const updated = savedJobs.filter(
            (jobId) => jobId !== id
        );

        setSavedJobs(updated);

        localStorage.setItem(
            "savedJobs",
            JSON.stringify(updated)
        );
    };


    /* FORM CHANGE */

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });

    };


    /* APPLY */

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!selectedJob) return;

        setAppliedJobs((prev) => [
            ...prev,
            selectedJob.id,
        ]);

        alert(
            `Application submitted successfully! 🎉\n\n` +
            `${selectedJob.title}\n` +
            `${selectedJob.company}`
        );

        setSelectedJob(null);

        setForm({
            name: "",
            email: "",
            phone: "",
            resume: "",
            message: "",
        });
    };


    return (
        <div className="saved-jobs-page">

            {/* HEADER */}

            <div className="saved-jobs-header">

                <div>

                    <p className="saved-jobs-small-title">
                        YOUR CAREER
                    </p>

                    <h1>
                        Saved <span>Jobs</span> 🔖
                    </h1>

                    <p className="saved-jobs-intro">
                        Keep track of the opportunities that interest
                        you and apply whenever you are ready.
                    </p>

                </div>

                <Link
                    to="/dashboard"
                    className="saved-jobs-back-btn"
                >
                    ← Back to Dashboard
                </Link>

            </div>


            {/* STATS */}

            <div className="saved-jobs-stats">

                <div className="saved-stat-card">

                    <div>🔖</div>

                    <div>
                        <strong>
                            {savedJobList.length}
                        </strong>

                        <span>
                            Saved Jobs
                        </span>
                    </div>

                </div>


                <div className="saved-stat-card">

                    <div>💼</div>

                    <div>
                        <strong>
                            {
                                savedJobList.filter(
                                    (job) =>
                                        job.type === "Full Time"
                                ).length
                            }
                        </strong>

                        <span>
                            Full Time
                        </span>
                    </div>

                </div>


                <div className="saved-stat-card">

                    <div>🎓</div>

                    <div>
                        <strong>
                            {
                                savedJobList.filter(
                                    (job) =>
                                        job.type === "Internship"
                                ).length
                            }
                        </strong>

                        <span>
                            Internships
                        </span>
                    </div>

                </div>

            </div>


            {/* SECTION */}

            <section className="saved-jobs-section">

                <div className="saved-jobs-section-heading">

                    <div>

                        <p>
                            YOUR COLLECTION
                        </p>

                        <h2>
                            Opportunities You Saved
                        </h2>

                    </div>

                    <Link
                        to="/jobs"
                        className="browse-jobs-btn"
                    >
                        🔍 Browse Jobs
                    </Link>

                </div>


                {/* EMPTY */}

                {savedJobList.length === 0 ? (

                    <div className="saved-jobs-empty">

                        <div className="saved-empty-icon">
                            🔖
                        </div>

                        <h3>
                            No Saved Jobs Yet
                        </h3>

                        <p>
                            You haven't saved any job opportunities.
                            Explore available jobs and save the ones
                            you are interested in.
                        </p>

                        <Link
                            to="/jobs"
                            className="empty-browse-btn"
                        >
                            Explore Jobs →
                        </Link>

                    </div>

                ) : (

                    <div className="saved-jobs-grid">

                        {savedJobList.map((job) => (

                            <div
                                className="saved-job-card"
                                key={job.id}
                            >

                                {/* TOP */}

                                <div className="saved-job-top">

                                    <div className="saved-job-icon">
                                        {job.icon}
                                    </div>

                                    <button
                                        className="remove-saved-btn"
                                        onClick={() =>
                                            removeSavedJob(job.id)
                                        }
                                        title="Remove from saved jobs"
                                    >
                                        ♥
                                    </button>

                                </div>


                                {/* INFO */}

                                <h3>
                                    {job.title}
                                </h3>

                                <p className="saved-job-company">
                                    🏢 {job.company}
                                </p>


                                {/* DETAILS */}

                                <div className="saved-job-details">

                                    <span>
                                        📍 {job.location}
                                    </span>

                                    <span>
                                        💼 {job.type}
                                    </span>

                                </div>


                                {/* SKILLS */}

                                <div className="saved-job-skills">

                                    {job.skills.map((skill) => (

                                        <span key={skill}>
                                            {skill}
                                        </span>

                                    ))}

                                </div>


                                {/* BOTTOM */}

                                <div className="saved-job-bottom">

                                    <div>
                                        <small>
                                            Salary
                                        </small>

                                        <strong>
                                            {job.salary}
                                        </strong>
                                    </div>

                                    <button
                                        className="saved-apply-btn"
                                        onClick={() =>
                                            setSelectedJob(job)
                                        }
                                    >
                                        {appliedJobs.includes(job.id)
                                            ? "✓ Applied"
                                            : "Apply Now →"}
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </section>


            {/* APPLICATION MODAL */}

            {selectedJob && (

                <div
                    className="application-overlay"
                    onClick={(e) => {
                        if (
                            e.target.className ===
                            "application-overlay"
                        ) {
                            setSelectedJob(null);
                        }
                    }}
                >

                    <div className="application-modal">

                        <button
                            className="application-close"
                            onClick={() =>
                                setSelectedJob(null)
                            }
                        >
                            ✕
                        </button>


                        <div className="application-header">

                            <div className="application-icon">
                                {selectedJob.icon}
                            </div>

                            <div>

                                <p>
                                    JOB APPLICATION
                                </p>

                                <h2>
                                    {selectedJob.title}
                                </h2>

                                <span>
                                    {selectedJob.company}
                                </span>

                            </div>

                        </div>


                        <form onSubmit={handleSubmit}>

                            <div className="application-form-grid">

                                <div className="application-field">

                                    <label>
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        required
                                    />

                                </div>


                                <div className="application-field">

                                    <label>
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                    />

                                </div>


                                <div className="application-field">

                                    <label>
                                        Phone Number
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={form.phone}
                                        onChange={handleChange}
                                        placeholder="Enter phone number"
                                        required
                                    />

                                </div>


                                <div className="application-field">

                                    <label>
                                        Resume Link
                                    </label>

                                    <input
                                        type="text"
                                        name="resume"
                                        value={form.resume}
                                        onChange={handleChange}
                                        placeholder="Paste resume link"
                                        required
                                    />

                                </div>

                            </div>


                            <div className="application-field">

                                <label>
                                    Why should we hire you?
                                </label>

                                <textarea
                                    name="message"
                                    rows="4"
                                    value={form.message}
                                    onChange={handleChange}
                                    placeholder="Write a short message..."
                                    required
                                />

                            </div>


                            <div className="application-actions">

                                <button
                                    type="button"
                                    className="application-cancel"
                                    onClick={() =>
                                        setSelectedJob(null)
                                    }
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="application-submit"
                                >
                                    Submit Application 🚀
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
}

export default SavedJobs;