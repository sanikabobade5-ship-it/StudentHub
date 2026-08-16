import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Resume() {
    const [form, setForm] = useState(() => {
        const saved = localStorage.getItem("resumeData");

        return saved
            ? JSON.parse(saved)
            : {
                name: "",
                role: "",
                email: "",
                phone: "",
                location: "",
                linkedin: "",
                github: "",
                objective: "",
                education: "",
                skills: "",
                projects: "",
                experience: "",
            };
    });

    useEffect(() => {
        localStorage.setItem("resumeData", JSON.stringify(form));
    }, [form]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleClear = () => {
        const confirmClear = window.confirm(
            "Are you sure you want to clear your resume?"
        );

        if (!confirmClear) return;

        const emptyForm = {
            name: "",
            role: "",
            email: "",
            phone: "",
            location: "",
            linkedin: "",
            github: "",
            objective: "",
            education: "",
            skills: "",
            projects: "",
            experience: "",
        };

        setForm(emptyForm);
        localStorage.removeItem("resumeData");
    };

    return (
        <div className="resume-page">

            {/* HEADER */}

            <div className="resume-top">

                <div>
                    <p className="resume-small-title">
                        RESUME BUILDER
                    </p>

                    <h1>
                        Build Your <span>Resume</span> 📄
                    </h1>

                    <p className="resume-subtitle">
                        Create a professional resume that highlights
                        your skills, education, projects and experience.
                    </p>
                </div>

                <Link
                    to="/dashboard"
                    className="resume-back-btn"
                >
                    ← Back to Dashboard
                </Link>

            </div>


            {/* MAIN CONTENT */}

            <div className="resume-builder-grid">

                {/* FORM */}

                <div className="resume-form-card">

                    <div className="resume-card-heading">

                        <div>
                            <p>PERSONAL DETAILS</p>
                            <h2>Resume Information</h2>
                        </div>

                        <span>✏️</span>

                    </div>


                    {/* PERSONAL INFORMATION */}

                    <div className="resume-section">

                        <h3>👤 Personal Information</h3>

                        <div className="resume-input-grid">

                            <div className="resume-field">
                                <label>Full Name</label>

                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                />
                            </div>

                            <div className="resume-field">
                                <label>Professional Title</label>

                                <input
                                    type="text"
                                    name="role"
                                    value={form.role}
                                    onChange={handleChange}
                                    placeholder="e.g. Web Developer"
                                />
                            </div>

                            <div className="resume-field">
                                <label>Email</label>

                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="example@email.com"
                                />
                            </div>

                            <div className="resume-field">
                                <label>Phone</label>

                                <input
                                    type="text"
                                    name="phone"
                                    value={form.phone}
                                    onChange={handleChange}
                                    placeholder="Enter phone number"
                                />
                            </div>

                            <div className="resume-field">
                                <label>Location</label>

                                <input
                                    type="text"
                                    name="location"
                                    value={form.location}
                                    onChange={handleChange}
                                    placeholder="City, State"
                                />
                            </div>

                            <div className="resume-field">
                                <label>LinkedIn</label>

                                <input
                                    type="text"
                                    name="linkedin"
                                    value={form.linkedin}
                                    onChange={handleChange}
                                    placeholder="LinkedIn profile"
                                />
                            </div>

                            <div className="resume-field full-width">
                                <label>GitHub</label>

                                <input
                                    type="text"
                                    name="github"
                                    value={form.github}
                                    onChange={handleChange}
                                    placeholder="GitHub profile"
                                />
                            </div>

                        </div>

                    </div>


                    {/* OBJECTIVE */}

                    <div className="resume-section">

                        <h3>🎯 Career Objective</h3>

                        <div className="resume-field">

                            <textarea
                                name="objective"
                                value={form.objective}
                                onChange={handleChange}
                                placeholder="Write a short professional career objective..."
                                rows="4"
                            />

                        </div>

                    </div>


                    {/* EDUCATION */}

                    <div className="resume-section">

                        <h3>🎓 Education</h3>

                        <div className="resume-field">

                            <textarea
                                name="education"
                                value={form.education}
                                onChange={handleChange}
                                placeholder="Example: Diploma in Computer Engineering - XYZ College - 2026"
                                rows="4"
                            />

                        </div>

                    </div>


                    {/* SKILLS */}

                    <div className="resume-section">

                        <h3>💻 Skills</h3>

                        <div className="resume-field">

                            <textarea
                                name="skills"
                                value={form.skills}
                                onChange={handleChange}
                                placeholder="Example: HTML, CSS, JavaScript, React, Python, Git"
                                rows="3"
                            />

                        </div>

                    </div>


                    {/* PROJECTS */}

                    <div className="resume-section">

                        <h3>🚀 Projects</h3>

                        <div className="resume-field">

                            <textarea
                                name="projects"
                                value={form.projects}
                                onChange={handleChange}
                                placeholder="Mention your projects, technologies used and project description..."
                                rows="5"
                            />

                        </div>

                    </div>


                    {/* EXPERIENCE */}

                    <div className="resume-section">

                        <h3>💼 Experience</h3>

                        <div className="resume-field">

                            <textarea
                                name="experience"
                                value={form.experience}
                                onChange={handleChange}
                                placeholder="Mention internship, OJT, training or work experience..."
                                rows="4"
                            />

                        </div>

                    </div>


                    {/* ACTIONS */}

                    <div className="resume-actions">

                        <button
                            className="resume-clear-btn"
                            onClick={handleClear}
                        >
                            🗑️ Clear
                        </button>

                        <button
                            className="resume-print-btn"
                            onClick={() => window.print()}
                        >
                            🖨️ Print / Save PDF
                        </button>

                    </div>

                </div>


                {/* LIVE PREVIEW */}

                <div className="resume-preview-wrapper">

                    <div className="resume-preview-label">
                        <span>LIVE PREVIEW</span>
                        <small>Updates automatically</small>
                    </div>

                    <div className="resume-preview">

                        <div className="resume-preview-header">

                            <h2>
                                {form.name || "Your Name"}
                            </h2>

                            <p>
                                {form.role || "Professional Title"}
                            </p>

                            <div className="resume-contact">

                                {form.email && (
                                    <span>📧 {form.email}</span>
                                )}

                                {form.phone && (
                                    <span>📱 {form.phone}</span>
                                )}

                                {form.location && (
                                    <span>📍 {form.location}</span>
                                )}

                            </div>

                        </div>


                        {/* OBJECTIVE */}

                        {form.objective && (
                            <div className="preview-section">

                                <h3>PROFILE</h3>

                                <p>{form.objective}</p>

                            </div>
                        )}


                        {/* EDUCATION */}

                        {form.education && (
                            <div className="preview-section">

                                <h3>EDUCATION</h3>

                                <p>{form.education}</p>

                            </div>
                        )}


                        {/* SKILLS */}

                        {form.skills && (
                            <div className="preview-section">

                                <h3>SKILLS</h3>

                                <div className="preview-skills">

                                    {form.skills
                                        .split(",")
                                        .map((skill) => (
                                            <span key={skill}>
                                                {skill.trim()}
                                            </span>
                                        ))}

                                </div>

                            </div>
                        )}


                        {/* PROJECTS */}

                        {form.projects && (
                            <div className="preview-section">

                                <h3>PROJECTS</h3>

                                <p>{form.projects}</p>

                            </div>
                        )}


                        {/* EXPERIENCE */}

                        {form.experience && (
                            <div className="preview-section">

                                <h3>EXPERIENCE</h3>

                                <p>{form.experience}</p>

                            </div>
                        )}


                        {!form.name &&
                            !form.objective &&
                            !form.education &&
                            !form.skills &&
                            !form.projects &&
                            !form.experience && (

                                <div className="resume-preview-empty">

                                    <div>📄</div>

                                    <h3>
                                        Your Resume Preview
                                    </h3>

                                    <p>
                                        Start filling the form to
                                        generate your resume.
                                    </p>

                                </div>

                            )}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Resume;