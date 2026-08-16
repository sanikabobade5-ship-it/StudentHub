function SkillCard({ skill }) {
    if (!skill) {
        return null;
    }

    return (
        <div className="skill-card">

            <div className="skill-card-icon">
                💡
            </div>

            <div className="skill-card-content">

                <h3>
                    {skill.name || skill.title}
                </h3>

                {skill.level && (
                    <span className="skill-card-level">
                        {skill.level}
                    </span>
                )}

                {skill.description && (
                    <p>
                        {skill.description}
                    </p>
                )}

                {skill.progress !== undefined && (
                    <div className="skill-card-progress">

                        <div className="skill-card-progress-bar">
                            <span
                                style={{
                                    width: `${skill.progress}%`,
                                }}
                            ></span>
                        </div>

                        <strong>
                            {skill.progress}%
                        </strong>

                    </div>
                )}

            </div>

        </div>
    );
}

export default SkillCard;