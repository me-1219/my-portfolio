import { profile } from "../data";
import CvButton from "./CvButton";
import { MapPin } from "lucide-react";
type Props = { onCv: () => void };

export default function Hero({ onCv }: Props) {
  return (
    <section className="hero" id="home">
      <CvButton onOpen={onCv} />

      {profile.photo ? (
        <img
          className="avatar"
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width={128}
          height={128}
          fetchPriority="high"
        />
      ) : (
        <div className="avatar" role="img" aria-label="Profile photo placeholder">
          {profile.initials}
        </div>
      )}

      <h1>{profile.name}</h1>
      <p className="role">{profile.role}</p>
      <p className="bio">{profile.bio}</p>
      <p className="meta">
        <span>
          <MapPin size={16} />
          {profile.location}
        </span>
        <span>🔗</span>
        <a
          href={profile.href}
          target="_blank"
          rel="noopener noreferrer"
          className="ulink"
  >
    {profile.site}
  </a>      </p>
      <div className="btns">
        <a className="pill main" href="/contact">Say hello</a>
        <a className="pill" href="/projects">See work</a>
      </div>
    </section>
  );
}
