import profiles from "../data/profiles.json";
import ProfileCard from "./ProfileCard";
import "../styles/card.css";

export default function CardList() {
  return (
    <div className="card-list">
      {profiles.map((profile, index) => (
        <ProfileCard
          key={index}
          age={profile.age}
          gender={profile.gender}
          job={profile.job}
          location={profile.location}
          tag={profile.tag}
          fb={profile.fb}
          ig={profile.ig}
        />
      ))}
    </div>
  );
}
