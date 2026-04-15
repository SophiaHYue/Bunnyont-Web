import { useState } from "react";
import "../styles/card.css";

interface ProfileProps {
  age: number;
  gender: string;
  job: string;
  location: string;
  tag: string;
  fb?: string;
  ig?: string;
}

export default function ProfileCard({ age, gender, job, location, tag, fb, ig }: ProfileProps) {
  const [avatar, setAvatar] = useState("/avatars/default.jpg");

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setAvatar(ev.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="card">
      <img src={avatar} alt="頭像" className="avatar" />
      <input type="file" accept="image/*" onChange={handleUpload} />

      <div className="info">
        <div className="tag">{tag}</div>
        <p>{age}歲 {gender}</p>
        <p>{job}</p>
        <p>{location}</p>
      </div>

      <div className="social">
        {fb && <a href={fb} target="_blank" rel="noopener noreferrer">FB</a>}
        {ig && <a href={ig} target="_blank" rel="noopener noreferrer">IG</a>}
      </div>

      <div className="buttons">
        <button className="follow">追蹤</button>
        <button className="ignore">忽略</button>
      </div>
    </div>
  );
}
