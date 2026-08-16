import { useState } from "react";
import { Link } from "react-router-dom";

function Projects() {
    const [projects, setProjects] = useState(() => {
        const saved = localStorage.getItem("campusProjects");
        return saved ? JSON.parse(saved) : [];
    });

    const [form, setForm] = useState({
        title: "",
        description: "",
        technologies: "",
        github: "",
        demo: "",
    });

    const [showForm, setShowForm] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const addProject = (e) => {
        e.preventDefault();

        if (!form.title.trim() || !form.description.trim()) {
            alert("Please enter project name and description.");
            return;
        }

        const newProject = {
            id: Date.now(),
            ...form,
        };

        const updatedProjects = [...projects, newProject];

        setProjects(updatedProjects);

        localStorage.setItem(
            "campusProjects",
            JSON.stringify(updatedProjects)
        );

        setForm({
            title: "",
            description: "",
            technologies: "",
            github: "",
            demo: "",
        });

        setShowForm(false);
    };

    const deleteProject = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project?"
        );

        if (!confirmDelete) return;

        const updatedProjects = projects.filter(
            (project) => project.id !== id
        );

        setProjects(updatedProjects);

        localStorage.setItem(
            "campusProjects",
            JSON.stringify(updatedProjects)
        );
    };

    return (
        <div className="projects-page">

            {/* HEADER */}

            <div className="projects-top">

                <div>
                    <p className="projects-small-title">
                        PROJECT PORTFOLIO
                    </p>

                    <h1>
                        My <span>Projects</span> 🚀
                    </h1>

                    <p className="projects-subtitle">
                        Showcase your academic, personal and professional
                        projects in one place.
                    </p>
                </div>

                <Link
                    to="/dashboard"
                    className="projects-back-btn"
                >
                    ← Back to Dashboard
                </Link>

            </div>


            {/* STATS */}

            <div className="projects-stats">

                <div className="project-stat-card">
                    <div>🚀</div>
                    <strong>{projects.length}</strong>
                    <span>Total Projects</span>
                </div>

                <div className="project-stat-card">
                    <div>💻</div>
                    <strong>
                        {projects.reduce((total, project) => {
                            if (!project.technologies) return total;

                            return (
                                total +
                                project.technologies
                                    .split(",")
                                    .filter((item) => item.trim()).length
                            );
                        }, 0)}
                    </strong>
                    <span>Technologies Used</span>
                </div>

                <div className="project-stat-card">
                    <div>🌐</div>
                    <strong>
                        {projects.filter((project) => project.demo).length}
                    </strong>
                    <span>Live Demos</span>
                </div>

            </div>


            {/* ADD PROJECT BUTTON */}

            <div className="projects-heading">

                <div>
                    <p>PORTFOLIO</p>
                    <h2>Build Your Project Portfolio</h2>
                </div>

                <button
                    className="add-project-btn"
                    onClick={() => setShowForm(!showForm)}
                >
                    {showForm ? "✕ Close" : "＋ Add Project"}
                </button>

            </div>


            {/* ADD PROJECT FORM */}

            {showForm && (
                <form
                    className="project-form-card"
                    onSubmit={addProject}
                >

                    <div className="project-form-title">
                        <div>➕</div>

                        <div>
                            <h3>Add New Project</h3>
                            <p>
                                Add your project details to your portfolio.
                            </p>
                        </div>
                    </div>


                    <div className="project-input-grid">

                        <div className="project-field">
                            <label>Project Name *</label>

                            <input
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="e.g. CampusConnect"
                            />
                        </div>


                        <div className="project-field">
                            <label>Technologies</label>

                            <input
                                type="text"
                                name="technologies"
                                value={form.technologies}
                                onChange={handleChange}
                                placeholder="React, JavaScript, CSS"
                            />
                        </div>


                        <div className="project-field full">
                            <label>Project Description *</label>

                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Describe what your project does..."
                                rows="4"
                            />
                        </div>


                        <div className="project-field">
                            <label>GitHub Link</label>

                            <input
                                type="text"
                                name="github"
                                value={form.github}
                                onChange={handleChange}
                                placeholder="https://github.com/..."
                            />
                        </div>


                        <div className="project-field">
                            <label>Live Demo Link</label>

                            <input
                                type="text"
                                name="demo"
                                value={form.demo}
                                onChange={handleChange}
                                placeholder="https://..."
                            />
                        </div>

                    </div>


                    <div className="project-form-actions">

                        <button
                            type="button"
                            className="project-cancel-btn"
                            onClick={() => setShowForm(false)}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="project-save-btn"
                        >
                            🚀 Add Project
                        </button>

                    </div>

                </form>
            )}


            {/* PROJECT LIST */}

            <div className="projects-grid">

                {projects.length === 0 ? (

                    <div className="projects-empty">

                        <div className="projects-empty-icon">
                            🚀
                        </div>

                        <h3>
                            No Projects Added Yet
                        </h3>

                        <p>
                            Start building your portfolio by adding
                            your first project.
                        </p>

                        <button
                            onClick={() => setShowForm(true)}
                            className="empty-add-project-btn"
                        >
                            ＋ Add Your First Project
                        </button>

                    </div>

                ) : (

                    projects.map((project, index) => (

                        <div
                            className="project-card"
                            key={project.id}
                        >

                            <div className="project-card-top">

                                <div className="project-number">
                                    {String(index + 1).padStart(2, "0")}
                                </div>

                                <button
                                    className="project-delete-btn"
                                    onClick={() =>
                                        deleteProject(project.id)
                                    }
                                    title="Delete Project"
                                >
                                    🗑️
                                </button>

                            </div>


                            <div className="project-icon">
                                🚀
                            </div>


                            <h3>
                                {project.title}
                            </h3>


                            <p className="project-description">
                                {project.description}
                            </p>


                            {project.technologies && (
                                <div className="project-technologies">

                                    {project.technologies
                                        .split(",")
                                        .map((tech) => (
                                            <span key={tech}>
                                                {tech.trim()}
                                            </span>
                                        ))}

                                </div>
                            )}


                            <div className="project-links">

                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        GitHub ↗
                                    </a>
                                )}

                                {project.demo && (
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Live Demo ↗
                                    </a>
                                )}

                            </div>

                        </div>

                    ))

                )}

            </div>


            {/* FOOTER MESSAGE */}

            <div className="projects-tip">

                <div>💡</div>

                <div>
                    <h3>
                        Build. Showcase. Grow.
                    </h3>

                    <p>
                        Every project you create adds valuable experience
                        to your portfolio and helps you stand out to recruiters.
                    </p>
                </div>

            </div>

        </div>
    );
}

export default Projects;