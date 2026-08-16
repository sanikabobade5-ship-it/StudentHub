import { useState } from "react";
import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";

const defaultJobs = [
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

function Jobs() {

    const [jobs] = useState(defaultJobs);

    const [search, setSearch] = useState("");

    const [savedJobs, setSavedJobs] = useState(() => {
        const saved = localStorage.getItem("savedJobs");
        return saved ? JSON.parse(saved) : [];
    });

    const [selectedJob, setSelectedJob] = useState(null);


    const [form, setForm] = useState(() => {

        const savedUser = localStorage.getItem("campusUser");

        if (savedUser) {

            const user = JSON.parse(savedUser);

            return {
                name: user.name || "",
                email: user.email || "",
                phone: user.mobile || "",
                education: "",
                skills: "",
                resume: "",
                linkedin: "",
                github: "",
                message: "",
            };
        }

        return {
            name: "",
            email: "",
            phone: "",
            education: "",
            skills: "",
            resume: "",
            linkedin: "",
            github: "",
            message: "",
        };
    });


    /* =========================
       SEARCH
    ========================= */

    const filteredJobs = jobs.filter((job) => {

        const text = `
            ${job.title}
            ${job.company}
            ${job.type}
            ${job.location}
            ${job.skills.join(" ")}
        `.toLowerCase();

        return text.includes(search.toLowerCase());
    });


    /* =========================
       SAVE JOB
    ========================= */

    const toggleSaveJob = (id) => {

        let updated;

        if (savedJobs.includes(id)) {

            updated = savedJobs.filter(
                (jobId) => jobId !== id
            );

        } else {

            updated = [...savedJobs, id];

        }

        setSavedJobs(updated);

        localStorage.setItem(
            "savedJobs",
            JSON.stringify(updated)
        );
    };


    /* =========================
       FORM CHANGE
    ========================= */

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };


    /* =========================
       APPLY
    ========================= */

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!selectedJob) return;


        /* =========================
           SAVE APPLICATION
        ========================= */

        const applications = JSON.parse(
            localStorage.getItem("jobApplications") || "[]"
        );


        const newApplication = {

            id: Date.now(),

            jobId: selectedJob.id,

            jobTitle: selectedJob.title,

            company: selectedJob.company,

            submittedAt: new Date().toLocaleString(),

            applicant: {
                name: form.name,
                email: form.email,
                phone: form.phone,
                education: form.education,
                skills: form.skills,
                resume: form.resume,
                linkedin: form.linkedin,
                github: form.github,
                message: form.message,
            },
        };


        const updatedApplications = [
            ...applications,
            newApplication,
        ];


        localStorage.setItem(
            "jobApplications",
            JSON.stringify(updatedApplications)
        );


        /* =========================
           CREATE NOTIFICATION
        ========================= */

        const savedNotifications = JSON.parse(
            localStorage.getItem(
                "campusNotifications"
            ) || "[]"
        );


        const newNotification = {

            id: `application-${newApplication.id}`,

            icon: selectedJob.icon || "💼",

            title: "Application Submitted",

            message:
                `Your application for ${selectedJob.title} at ${selectedJob.company} has been submitted successfully.`,

            time: "Just now",

            type: "application",

            read: false,
        };


        const updatedNotifications = [

            newNotification,

            ...savedNotifications,

        ];


        localStorage.setItem(
            "campusNotifications",
            JSON.stringify(updatedNotifications)
        );


        /* =========================
           UPDATE HEADER BELL
        ========================= */

        window.dispatchEvent(
            new Event("notificationsUpdated")
        );


        /* =========================
           SUCCESS
        ========================= */

        alert(
            `Application submitted successfully for ${selectedJob.title}!`
        );


        /* =========================
           CLOSE MODAL
        ========================= */

        setSelectedJob(null);


        /* =========================
           RESET FORM
        ========================= */

        setForm({

            name: "",
            email: "",
            phone: "",
            education: "",
            skills: "",
            resume: "",
            linkedin: "",
            github: "",
            message: "",

        });
    };


    return (

        <div className="jobs-page">


            {/* =========================
                HEADER
            ========================= */}

            <div className="jobs-header">

                <div className="jobs-heading-content">

                    <p className="jobs-small-title">
                        CAREER OPPORTUNITIES
                    </p>

                    <h1>
                        Find Your <span>Dream Job</span> 💼
                    </h1>

                    <p className="jobs-intro">
                        Explore internships and job opportunities
                        that match your skills and career goals.
                    </p>

                </div>


                <Link
                    to="/dashboard"
                    className="jobs-back-btn"
                >
                    ← Back to Dashboard
                </Link>

            </div>


            {/* =========================
                SEARCH
            ========================= */}

            <div className="jobs-search-box">

                <input
                    type="text"
                    placeholder="Search jobs, skills, companies or locations..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                />

                <button type="button">
                    🔍 Search
                </button>

            </div>


            {/* =========================
                JOB SECTION
            ========================= */}

            <section className="jobs-section">

                <div className="jobs-section-heading">

                    <div>

                        <p className="jobs-section-label">
                            OPPORTUNITIES
                        </p>

                        <h2>
                            Latest Jobs & Internships
                        </h2>

                    </div>

                    <span>
                        {filteredJobs.length} Opportunities
                    </span>

                </div>


                {/* JOB CARDS */}

                {filteredJobs.length > 0 ? (

                    <div className="jobs-grid">

                        {filteredJobs.map((job) => (

                            <JobCard
                                key={job.id}
                                job={job}
                                savedJobs={savedJobs}
                                onSave={toggleSaveJob}
                                onApply={setSelectedJob}
                            />

                        ))}

                    </div>

                ) : (

                    <div className="jobs-empty">

                        <div>
                            🔍
                        </div>

                        <h3>
                            No Jobs Found
                        </h3>

                        <p>
                            Try searching with another keyword.
                        </p>

                    </div>

                )}

            </section>


            {/* =========================
                APPLICATION MODAL
            ========================= */}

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


                        {/* CLOSE */}

                        <button
                            type="button"
                            className="application-close"
                            onClick={() =>
                                setSelectedJob(null)
                            }
                        >
                            ✕
                        </button>


                        {/* HEADER */}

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
                                    {" • "}
                                    {selectedJob.location}
                                </span>

                            </div>

                        </div>


                        {/* FORM */}

                        <form onSubmit={handleSubmit}>

                            <div className="application-form-grid">


                                {/* NAME */}

                                <div className="application-field">

                                    <label>
                                        Full Name *
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Enter your full name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                {/* EMAIL */}

                                <div className="application-field">

                                    <label>
                                        Email Address *
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                {/* PHONE */}

                                <div className="application-field">

                                    <label>
                                        Phone Number *
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="Enter phone number"
                                        value={form.phone}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                {/* EDUCATION */}

                                <div className="application-field">

                                    <label>
                                        Education *
                                    </label>

                                    <input
                                        type="text"
                                        name="education"
                                        placeholder="e.g. Diploma in Computer Engineering"
                                        value={form.education}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                {/* SKILLS */}

                                <div className="application-field">

                                    <label>
                                        Skills *
                                    </label>

                                    <input
                                        type="text"
                                        name="skills"
                                        placeholder="React, JavaScript, HTML, CSS"
                                        value={form.skills}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                {/* RESUME */}

                                <div className="application-field">

                                    <label>
                                        Resume Link *
                                    </label>

                                    <input
                                        type="url"
                                        name="resume"
                                        placeholder="https://..."
                                        value={form.resume}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                {/* LINKEDIN */}

                                <div className="application-field">

                                    <label>
                                        LinkedIn
                                    </label>

                                    <input
                                        type="url"
                                        name="linkedin"
                                        placeholder="https://linkedin.com/in/..."
                                        value={form.linkedin}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* GITHUB */}

                                <div className="application-field">

                                    <label>
                                        GitHub
                                    </label>

                                    <input
                                        type="url"
                                        name="github"
                                        placeholder="https://github.com/..."
                                        value={form.github}
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>


                            {/* MESSAGE */}

                            <div className="application-field">

                                <label>
                                    Why should we hire you? *
                                </label>

                                <textarea
                                    name="message"
                                    rows="5"
                                    placeholder="Write a short message about your skills, experience and interest in this role..."
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            {/* ACTIONS */}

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
                                    Submit Application →
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Jobs;