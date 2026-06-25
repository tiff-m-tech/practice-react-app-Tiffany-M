import ProfileCard from "./ProfileCard";

export default function ProfileContainer() {
    const profileData = [
        {
            id: 2342,
            name: "Alex",
            age: 25,
            bio: "A software engineer who loves hiking.",
        },
        {
            id: 9283,
            name: "Taylor",
            age: 30,
            bio: "A designer passionate about photography.",
        },
        {
            id: 2904,
            name: "Tiffany",
            age: 38,
            bio: "A cake decorator who loves arts and crafts.",
        },
        {
            id: 3481,
            name: "Courtney",
            age: 25,
            bio: "A software engineer who loves cooking.",
        },
        {
            id: 2458,
            name: "Caitlin",
            age: 27,
            bio: "A designer passionate about bike riding.",
        },
        {
            id: 9834,
            name: "Justin",
            age: 34,
            bio: "Dog walker who loves reading.",
        },
    ];

    return (
        <div className="profile-container">
            <header>
                <h1>User Profiles</h1>
            </header>
            {profileData.map((profile) => (
                <ProfileCard key={profile.id} name={profile.name} age={profile.age} bio={profile.bio} />
            ))}
        </div>
    );
}
