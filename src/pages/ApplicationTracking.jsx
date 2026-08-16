import { useState } from "react";
import { Link } from "react-router-dom";

function ApplicationTracking() {

    const [applications, setApplications] = useState(() => {
        return JSON.parse(
            localStorage.getItem("campusApplications") || "[]"
        );
    });


    /* =========================
       UPDATE APPLICATION STATUS
    ========================= */

    const updateStatus = (id, newStatus) => {

        const currentApplication = applications.find(
            (application) => application.id === id
        );

        if (!currentApplication) return;


        const oldStatus =
            currentApplication.status || "Applied";


        // Same status → do nothing
        if (oldStatus === newStatus) {
            return;
        }


        /* =========================
           UPDATE APPLICATION
        ========================= */

        const updatedApplications = applications.map(
            (application) =>
                application.id === id
                    ? {
                          ...application,
                          status: newStatus,
                      }
                    : application
        );


        setApplications(updatedApplications);


        localStorage.setItem(
            "campusApplications",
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


        let notificationIcon = "📋";

        if (newStatus === "Shortlisted") {
            notificationIcon = "⭐";
        }

        if (newStatus === "Interview") {
            notificationIcon = "🎤";
        }

        if (newStatus === "Selected") {
            notificationIcon = "🏆";
        }

        if (newStatus === "Rejected") {
            notificationIcon = "❌";
        }


        const newNotification = {

            id: `status-${id}-${Date.now()}`,

            icon: notificationIcon,

            title: "Application Status Updated",

            message:
                `Your application for ${currentApplication.title} at ${currentApplication.company} changed from ${oldStatus} to ${newStatus}.`,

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
           SUCCESS MESSAGE
        ========================= */

        alert(
            `Application status updated to ${newStatus}!`
        );
    };


    /* =========================
       STATS
    ========================= */

    const totalApplications =
        applications.length;


    const appliedCount =
        applications.filter(
            (app) =>
                (app.status || "Applied") ===
                "Applied"
        ).length;


    const interviewCount =
        applications.filter(
            (app) =>
                app.status ===
                "Interview"
        ).length;


    const selectedCount =
        applications.filter(
            (app) =>
                app.status ===
                "Selected"
        ).length;


    return (

        <div className="applications-page">


            {/* =========================
                HEADER
            ========================= */}

            <div className="applications-top">

                <div>

                    <p className="applications-small-title">
                        CAREER TRACKING
                    </p>


                    <h1>
                        My <span>Applications</span> 📋
                    </h1>


                    <p className="applications-subtitle">
                        Track your job and internship
                        applications in one place.
                    </p>

                </div>


                <Link
                    to="/dashboard"
                    className="applications-back-btn"
                >
                    ← Back to Dashboard
                </Link>

            </div>



            {/* =========================
                STATS
            ========================= */}

            <div className="application-stats">


                <div className="application-stat-card">

                    <div>
                        📨
                    </div>

                    <strong>
                        {totalApplications}
                    </strong>

                    <span>
                        Total Applications
                    </span>

                </div>



                <div className="application-stat-card">

                    <div>
                        🟡
                    </div>

                    <strong>
                        {appliedCount}
                    </strong>

                    <span>
                        Applied
                    </span>

                </div>



                <div className="application-stat-card">

                    <div>
                        🎯
                    </div>

                    <strong>
                        {interviewCount}
                    </strong>

                    <span>
                        Interviews
                    </span>

                </div>



                <div className="application-stat-card">

                    <div>
                        🏆
                    </div>

                    <strong>
                        {selectedCount}
                    </strong>

                    <span>
                        Selected
                    </span>

                </div>

            </div>



            {/* =========================
                APPLICATION SECTION
            ========================= */}

            <section className="applications-section">


                <div className="applications-section-heading">

                    <div>

                        <p>
                            APPLICATION TRACKER
                        </p>


                        <h2>
                            Track Your Applications
                        </h2>

                    </div>

                </div>



                {/* NO APPLICATIONS */}

                {applications.length === 0 ? (

                    <div className="applications-empty">


                        <div>
                            📋
                        </div>


                        <h3>
                            No Applications Yet
                        </h3>


                        <p>
                            Apply for jobs or internships
                            and your applications will
                            appear here.
                        </p>


                        <Link
                            to="/jobs"
                            className="browse-jobs-btn"
                        >
                            💼 Browse Jobs
                        </Link>


                    </div>

                ) : (


                    /* APPLICATION LIST */

                    <div className="applications-list">


                        {applications.map(
                            (application) => (

                                <div
                                    className="application-card"
                                    key={application.id}
                                >


                                    {/* ICON */}

                                    <div className="application-company-icon">

                                        {application.icon ||
                                            "💼"}

                                    </div>



                                    {/* MAIN INFO */}

                                    <div className="application-main">


                                        <h3>
                                            {
                                                application.title
                                            }
                                        </h3>


                                        <p>
                                            🏢{" "}
                                            {
                                                application.company
                                            }
                                        </p>


                                        <small>
                                            📅 Applied on{" "}
                                            {
                                                application.date ||
                                                application.submittedAt ||
                                                "Recently"
                                            }
                                        </small>

                                    </div>



                                    {/* STATUS */}

                                    <div className="application-status">


                                        <label>
                                            Status
                                        </label>


                                        <select
                                            value={
                                                application.status ||
                                                "Applied"
                                            }

                                            onChange={(e) =>
                                                updateStatus(
                                                    application.id,
                                                    e.target.value
                                                )
                                            }
                                        >


                                            <option value="Applied">
                                                Applied
                                            </option>


                                            <option value="Shortlisted">
                                                Shortlisted
                                            </option>


                                            <option value="Interview">
                                                Interview
                                            </option>


                                            <option value="Selected">
                                                Selected
                                            </option>


                                            <option value="Rejected">
                                                Rejected
                                            </option>


                                        </select>

                                    </div>


                                </div>

                            )
                        )}

                    </div>

                )}

            </section>

        </div>
    );
}


export default ApplicationTracking;