import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const defaultCourses = [
    {
        id: 1,
        title: "Web Development",
        platform: "CampusConnect",
        progress: 75,
        icon: "💻",
        completed: false,
    },
    {
        id: 2,
        title: "JavaScript Fundamentals",
        platform: "Online Learning",
        progress: 60,
        icon: "⚡",
        completed: false,
    },
    {
        id: 3,
        title: "UI/UX Design",
        platform: "Design Academy",
        progress: 100,
        icon: "🎨",
        completed: true,
    },
];

function Courses() {
    const [courses, setCourses] = useState([]);
    const [showForm, setShowForm] = useState(false);

    const [title, setTitle] = useState("");
    const [platform, setPlatform] = useState("");
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const savedCourses = localStorage.getItem("campusCourses");

        if (savedCourses) {
            setCourses(JSON.parse(savedCourses));
        } else {
            setCourses(defaultCourses);
            localStorage.setItem(
                "campusCourses",
                JSON.stringify(defaultCourses)
            );
        }
    }, []);

    useEffect(() => {
        if (courses.length > 0) {
            localStorage.setItem(
                "campusCourses",
                JSON.stringify(courses)
            );
        }
    }, [courses]);

    const handleAddCourse = (e) => {
        e.preventDefault();

        if (!title.trim() || !platform.trim()) {
            return;
        }

        const newCourse = {
            id: Date.now(),
            title: title.trim(),
            platform: platform.trim(),
            progress: Number(progress),
            icon: "📚",
            completed: Number(progress) === 100,
        };

        setCourses((prevCourses) => [
            ...prevCourses,
            newCourse,
        ]);

        setTitle("");
        setPlatform("");
        setProgress(0);
        setShowForm(false);
    };

    const toggleComplete = (id) => {
        setCourses((prevCourses) =>
            prevCourses.map((course) =>
                course.id === id
                    ? {
                          ...course,
                          completed: !course.completed,
                          progress: !course.completed
                              ? 100
                              : 0,
                      }
                    : course
            )
        );
    };

    const deleteCourse = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this course?"
        );

        if (!confirmDelete) {
            return;
        }

        setCourses((prevCourses) =>
            prevCourses.filter((course) => course.id !== id)
        );
    };

    return (
        <div className="courses-page">

            {/* HEADER */}
            <div className="courses-top">

                <div>
                    <p className="courses-small-title">
                        LEARNING HUB
                    </p>

                    <h1>
                        My <span>Courses</span> 📚
                    </h1>

                    <p className="courses-subtitle">
                        Track your learning journey, manage your courses
                        and build industry-ready skills.
                    </p>
                </div>

                <div className="courses-actions">

                    <Link
                        to="/dashboard"
                        className="courses-dashboard-btn"
                    >
                        ← Dashboard
                    </Link>

                    <button
                        className="add-course-btn"
                        onClick={() => setShowForm(!showForm)}
                    >
                        {showForm ? "✕ Close" : "+ Add Course"}
                    </button>

                </div>

            </div>

            {/* ADD COURSE FORM */}
            {showForm && (
                <div className="course-form-card">

                    <h2>Add New Course</h2>

                    <form onSubmit={handleAddCourse}>

                        <div className="course-form-grid">

                            <div className="course-form-group">

                                <label>
                                    Course Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="e.g. React JS"
                                    value={title}
                                    onChange={(e) =>
                                        setTitle(e.target.value)
                                    }
                                    required
                                />

                            </div>

                            <div className="course-form-group">

                                <label>
                                    Platform / Provider
                                </label>

                                <input
                                    type="text"
                                    placeholder="e.g. Udemy"
                                    value={platform}
                                    onChange={(e) =>
                                        setPlatform(e.target.value)
                                    }
                                    required
                                />

                            </div>

                            <div className="course-form-group">

                                <label>
                                    Progress: {progress}%
                                </label>

                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={progress}
                                    onChange={(e) =>
                                        setProgress(e.target.value)
                                    }
                                />

                            </div>

                        </div>

                        <button
                            type="submit"
                            className="save-course-btn"
                        >
                            Save Course
                        </button>

                    </form>

                </div>
            )}

            {/* COURSE STATS */}
            <div className="course-stats">

                <div className="course-stat-card">
                    <span>📚</span>
                    <div>
                        <strong>{courses.length}</strong>
                        <p>Total Courses</p>
                    </div>
                </div>

                <div className="course-stat-card">
                    <span>✅</span>
                    <div>
                        <strong>
                            {
                                courses.filter(
                                    (course) => course.completed
                                ).length
                            }
                        </strong>
                        <p>Completed</p>
                    </div>
                </div>

                <div className="course-stat-card">
                    <span>🚀</span>
                    <div>
                        <strong>
                            {
                                courses.filter(
                                    (course) => !course.completed
                                ).length
                            }
                        </strong>
                        <p>In Progress</p>
                    </div>
                </div>

            </div>

            {/* COURSES */}
            <section className="courses-section">

                <div className="courses-section-heading">

                    <div>
                        <p>YOUR LEARNING</p>

                        <h2>
                            Course <span>Progress</span>
                        </h2>
                    </div>

                </div>

                {courses.length === 0 ? (
                    <div className="empty-courses">
                        <div>📚</div>

                        <h3>
                            No courses yet
                        </h3>

                        <p>
                            Start your learning journey by adding
                            your first course.
                        </p>

                        <button
                            onClick={() => setShowForm(true)}
                        >
                            + Add Your First Course
                        </button>
                    </div>
                ) : (
                    <div className="courses-grid">

                        {courses.map((course) => (
                            <div
                                className={`course-card ${
                                    course.completed
                                        ? "course-completed"
                                        : ""
                                }`}
                                key={course.id}
                            >

                                <div className="course-card-top">

                                    <div className="course-icon">
                                        {course.icon}
                                    </div>

                                    {course.completed && (
                                        <span className="completed-badge">
                                            ✓ Completed
                                        </span>
                                    )}

                                </div>

                                <h3>
                                    {course.title}
                                </h3>

                                <p className="course-platform">
                                    {course.platform}
                                </p>

                                <div className="course-progress-top">

                                    <span>
                                        Progress
                                    </span>

                                    <strong>
                                        {course.progress}%
                                    </strong>

                                </div>

                                <div className="course-progress-bar">
                                    <span
                                        style={{
                                            width: `${course.progress}%`,
                                        }}
                                    ></span>
                                </div>

                                <div className="course-card-actions">

                                    <button
                                        className="course-complete-btn"
                                        onClick={() =>
                                            toggleComplete(course.id)
                                        }
                                    >
                                        {course.completed
                                            ? "↩ Continue"
                                            : "✓ Complete"}
                                    </button>

                                    <button
                                        className="course-delete-btn"
                                        onClick={() =>
                                            deleteCourse(course.id)
                                        }
                                    >
                                        🗑️
                                    </button>

                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </section>

        </div>
    );
}

export default Courses;