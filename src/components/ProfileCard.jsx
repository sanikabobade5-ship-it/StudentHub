function ProfileCard({ user }) {
    if (!user) {
        return null;
    }

    return (
        <div className="profile-card">

            <div className="profile-card-avatar">
                {user.name?.charAt(0).toUpperCase()}
            </div>

            <div className="profile-card-content">

                <p className="profile-card-label">
                    STUDENT PROFILE
                </p>

                <h3>
                    {user.name}
                </h3>

                <p className="profile-card-role">
                    Student • CampusConnect
                </p>

                <div className="profile-card-details">

                    <span>
                        📧 {user.email}
                    </span>

                    <span>
                        📱 {user.mobile}
                    </span>

                </div>

            </div>

        </div>
    );
}

export default ProfileCard;