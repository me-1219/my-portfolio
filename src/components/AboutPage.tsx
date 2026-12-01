
import { about, cv, profile } from "../data";
import Reactions from "./Reactions";

export default function AboutPage() {
  return (
    <main className="about">
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href="#/">{profile.name}</a>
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
          <b>{profile.name}</b>
          <p>{about.line}</p>
        </div>
      </div>

      <div className="prose">
        <p>
          I'm <b>{profile.name}</b>, a full-stack software developer.
          I enjoy building practical software solutions and exploring
          new technologies.
        </p>

        <p>
          I develop responsive websites, e-commerce platforms,
          and full-stack applications using React, JavaScript,
          Python, Django, Node.js, and modern database technologies.
          I also have experience with REST APIs, deploying VPS servers,
          and maintaining web applications.
        </p>

        <p>
          Through freelance client projects, independent development,
          and volunteer technology work, I continue to gain
          real-world experience and improve my skills.
        </p>

        <p>
          Some of my projects include{" "}
          <a className="ulink" href="#work">
            Ethiopian Research Analytics Platform
          </a>
          ,{" "}
          <a className="ulink" href="#work">
            Misgie LCD Store
          </a>
          , and{" "}
          <a className="ulink" href="#work">
            Mulie Shoes
          </a>
          .
        </p>
      </div>

      <Reactions />

      <section className="path">
        <p className="label">My Journey</p>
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
