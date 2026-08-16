function JobCard({ job, savedJobs, onSave, onApply }) {
    const isSaved = savedJobs.includes(job.id);

    return (
        <div className="job-card">

            <div className="job-card-top">

                <div className="job-icon">
                    {job.icon}
                </div>

                <div className="job-type-badge">
                    {job.type}
                </div>

            </div>


            <div className="job-main-info">

                <h3>{job.title}</h3>

                <p className="job-company">
                    🏢 {job.company}
                </p>

            </div>


            <div className="job-details">

                <span>
                    📍 {job.location}
                </span>

                <span>
                    💰 {job.salary}
                </span>

            </div>


            <div className="job-skills">

                <small>Skills</small>

                <div className="job-skills-list">

                    {job.skills.map((skill) => (
                        <span key={skill}>
                            {skill}
                        </span>
                    ))}

                </div>

            </div>


            <div className="job-bottom">

                <div className="job-salary">

                    <small>Salary</small>

                    <strong>
                        {job.salary}
                    </strong>

                </div>


                <div className="job-card-buttons">

                    <button
                        type="button"
                        className={`save-job-btn ${
                            isSaved ? "saved" : ""
                        }`}
                        onClick={() => onSave(job.id)}
                        title={
                            isSaved
                                ? "Remove from Saved Jobs"
                                : "Save Job"
                        }
                    >
                        {isSaved ? "♥" : "♡"}
                    </button>


                    <button
                        type="button"
                        className="apply-job-btn"
                        onClick={() => onApply(job)}
                    >
                        Apply Now →
                    </button>

                </div>

            </div>

        </div>
    );
}

export default JobCard;