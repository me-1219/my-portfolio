
import { about, profile } from "../data";
import Reactions from "./Reactions";

export default function AboutPage() {
  return (
    <main className="about">
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href="/">{profile.name}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">About</span>
      </nav>

      <div className="who">
        {profile.photo ? (
          <img
            className="avatar sm"
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={82}
            height={82}
          />
        ) : (
          <div
            className="avatar sm"
            role="img"
            aria-label="Profile photo placeholder"
          >
            {profile.initials}
          </div>
        )}

        <div>
          <h1>{profile.name}</h1>
          <p>{about.line}</p>
        </div>
      </div>

      <div className="prose">
        <p>
          I'm <b>{profile.name}</b>, a Full-Stack Software Developer
          with a background in Computer Science. I'm passionate
          about building practical web applications and digital
          solutions that solve real-world problems.
        </p>

        <p>
          My work covers frontend and backend development,
          API integration, database management, and application
          deployment. I enjoy turning ideas into functional,
          user-friendly products.
        </p>

        <p>
          My experience includes freelance client projects,
          a healthcare software development internship,
          independent products, and community technology projects.
          I'm always learning, improving, and exploring new ways
          to build better software.
        </p>

        <p>
          Some of my projects include{" "}
          <a className="ulink" href="/projects">
             Publication Analytics Platform
          </a>
          ,{" "}
          <a className="ulink" href="/projects">
            Misgie LCD Store
          </a>
          , and{" "}
          <a className="ulink" href="/projects">
            Mulie Shoes
          </a>
          .
        </p>
      </div>

      <Reactions />

      <section className="path">
        <h2 className="label">My Journey</h2>
        <ol>
          {about.path.map((item, i) => (
            <li key={item}>
              <span>{item}</span>
              <span className="pn">
                {String(i + 1).padStart(2, "0")}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
