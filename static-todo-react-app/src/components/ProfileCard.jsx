export default function ProfileCard({ name, age, bio }) {
    return (
        <div className="profile-card">
            <h3>Profile</h3>
            <div className="profile-info">
                <strong>Name:</strong> {name}
            </div>
            <div className="profile-info">
                <strong>Age:</strong> {age}
            </div>
            <div className="profile-info">
                <strong>Bio:</strong> {bio}
            </div>
        </div>
    );
}
