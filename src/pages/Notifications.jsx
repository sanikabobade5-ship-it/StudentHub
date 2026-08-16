import { useState } from "react";
import { Link } from "react-router-dom";

function Notifications() {

    const createNotifications = () => {

        const notifications = [];

        // APPLICATION NOTIFICATIONS
        const applications = JSON.parse(
            localStorage.getItem("campusApplications") || "[]"
        );

        applications.forEach((application) => {
            notifications.push({
                id: `application-${application.id}`,
                icon: application.icon || "💼",
                title: "Application Update",
                message: `${application.title} at ${application.company} is currently ${application.status || "Applied"}.`,
                time: application.date || "Recently",
                type: "application",
                read: false,
            });
        });


        // ROADMAP NOTIFICATION
        const roadmapCompleted = JSON.parse(
            localStorage.getItem("roadmapCompleted") || "[]"
        );

        if (roadmapCompleted.length < 8) {

            notifications.push({
                id: "roadmap-progress",
                icon: "🎯",
                title: "Continue Your Career Roadmap",
                message:
                    "Complete your next roadmap step to keep moving towards your career goal.",
                time: "Career Planning",
                type: "roadmap",
                read: false,
            });

        } else {

            notifications.push({
                id: "roadmap-complete",
                icon: "🏆",
                title: "Career Roadmap Completed",
                message:
                    "Amazing! You have completed all your career roadmap steps.",
                time: "Career Planning",
                type: "success",
                read: false,
            });
        }


        // PROJECT NOTIFICATION
        const projects = JSON.parse(
            localStorage.getItem("campusProjects") || "[]"
        );

        if (projects.length === 0) {

            notifications.push({
                id: "project-reminder",
                icon: "🚀",
                title: "Build Your Project Portfolio",
                message:
                    "Add at least one project to showcase your practical skills to recruiters.",
                time: "Portfolio",
                type: "project",
                read: false,
            });

        } else {

            notifications.push({
                id: "project-success",
                icon: "🚀",
                title: "Project Portfolio Updated",
                message:
                    `You currently have ${projects.length} project${projects.length > 1 ? "s" : ""} in your portfolio.`,
                time: "Portfolio",
                type: "project",
                read: false,
            });
        }


        // RESUME NOTIFICATION
        const resumeData = localStorage.getItem("resumeData");

        if (!resumeData) {

            notifications.push({
                id: "resume-reminder",
                icon: "📄",
                title: "Complete Your Resume",
                message:
                    "Create and maintain a professional resume with your latest skills and projects.",
                time: "Resume",
                type: "resume",
                read: false,
            });

        } else {

            notifications.push({
                id: "resume-ready",
                icon: "📄",
                title: "Resume Ready",
                message:
                    "Your resume information is saved. Keep it updated with your latest achievements.",
                time: "Resume",
                type: "success",
                read: false,
            });
        }


        // SKILLS NOTIFICATION
        const skills = JSON.parse(
            localStorage.getItem("campusSkills") || "[]"
        );

        if (skills.length === 0) {

            notifications.push({
                id: "skills-reminder",
                icon: "💻",
                title: "Add Your Skills",
                message:
                    "Add your technical and professional skills to improve your career profile.",
                time: "Skills",
                type: "skills",
                read: false,
            });
        }


        return notifications;
    };


    // LOAD NOTIFICATIONS
    const [notifications, setNotifications] = useState(() => {

        const saved = localStorage.getItem(
            "campusNotifications"
        );

        if (saved) {
            return JSON.parse(saved);
        }

        const initialNotifications = createNotifications();

        localStorage.setItem(
            "campusNotifications",
            JSON.stringify(initialNotifications)
        );

        return initialNotifications;
    });


    // UNREAD COUNT
    const unreadCount = notifications.filter(
        (notification) => !notification.read
    ).length;


    // UPDATE HEADER BELL
    const updateHeaderBell = () => {
        window.dispatchEvent(
            new Event("notificationsUpdated")
        );
    };


    // MARK SINGLE NOTIFICATION AS READ
    const markAsRead = (id) => {

        const updated = notifications.map(
            (notification) =>
                notification.id === id
                    ? {
                          ...notification,
                          read: true,
                      }
                    : notification
        );

        setNotifications(updated);

        localStorage.setItem(
            "campusNotifications",
            JSON.stringify(updated)
        );

        updateHeaderBell();
    };


    // MARK ALL AS READ
    const markAllAsRead = () => {

        const updated = notifications.map(
            (notification) => ({
                ...notification,
                read: true,
            })
        );

        setNotifications(updated);

        localStorage.setItem(
            "campusNotifications",
            JSON.stringify(updated)
        );

        updateHeaderBell();
    };


    // CLEAR ALL
    const clearNotifications = () => {

        setNotifications([]);

        localStorage.setItem(
            "campusNotifications",
            JSON.stringify([])
        );

        updateHeaderBell();
    };


    return (
        <div className="notifications-page">

            {/* HEADER */}

            <div className="notifications-top">

                <div>

                    <p className="notifications-small-title">
                        NOTIFICATION CENTER
                    </p>

                    <h1>
                        My <span>Notifications</span> 🔔
                    </h1>

                    <p className="notifications-subtitle">
                        Stay updated with your career activities,
                        applications and learning progress.
                    </p>

                </div>


                <Link
                    to="/dashboard"
                    className="notifications-back-btn"
                >
                    ← Back to Dashboard
                </Link>

            </div>


            {/* SUMMARY */}

            <div className="notifications-summary">

                <div className="notification-summary-info">

                    <div className="notification-summary-icon">
                        🔔
                    </div>

                    <div>

                        <strong>
                            {unreadCount}
                        </strong>

                        <span>
                            Unread Notifications
                        </span>

                    </div>

                </div>


                <div className="notification-action-buttons">

                    <button
                        onClick={markAllAsRead}
                        className="mark-read-btn"
                    >
                        ✓ Mark All as Read
                    </button>


                    <button
                        onClick={clearNotifications}
                        className="clear-notifications-btn"
                    >
                        🗑 Clear All
                    </button>

                </div>

            </div>


            {/* NOTIFICATION LIST */}

            <section className="notifications-section">

                <div className="notifications-section-heading">

                    <div>

                        <p>
                            YOUR UPDATES
                        </p>

                        <h2>
                            Recent Notifications
                        </h2>

                    </div>

                </div>


                {notifications.length === 0 ? (

                    <div className="notifications-empty">

                        <div className="notifications-empty-icon">
                            🔔
                        </div>

                        <h3>
                            You're All Caught Up!
                        </h3>

                        <p>
                            There are no new notifications at the moment.
                        </p>

                        <Link
                            to="/dashboard"
                            className="notifications-dashboard-btn"
                        >
                            ← Go to Dashboard
                        </Link>

                    </div>

                ) : (

                    <div className="notifications-list">

                        {notifications.map(
                            (notification) => (

                                <div
                                    key={notification.id}
                                    className={`notification-card ${
                                        notification.read
                                            ? "notification-read"
                                            : "notification-unread"
                                    }`}
                                    onClick={() =>
                                        markAsRead(
                                            notification.id
                                        )
                                    }
                                >

                                    <div
                                        className={`notification-icon notification-${notification.type}`}
                                    >
                                        {notification.icon}
                                    </div>


                                    <div className="notification-content">

                                        <div className="notification-title-row">

                                            <h3>
                                                {notification.title}
                                            </h3>


                                            {!notification.read && (
                                                <span className="unread-label">
                                                    NEW
                                                </span>
                                            )}

                                        </div>


                                        <p>
                                            {notification.message}
                                        </p>


                                        <small>
                                            🕒 {notification.time}
                                        </small>

                                    </div>


                                    {!notification.read && (
                                        <span className="notification-dot">
                                        </span>
                                    )}

                                </div>

                            )
                        )}

                    </div>

                )}

            </section>

        </div>
    );
}

export default Notifications;