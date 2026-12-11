import React, { useEffect } from "react";
import "./team.css";

const people = [
  {
    "name": "Ngô Minh Tâm",
    "role": "Product & rights policy",
    "bio": "Shapes how teams record permissions and the reasons behind each retrieval decision.",
    "image": "/team-portraits/ngo-minh-tam.jpg"
  },
  {
    "name": "Tô Hải Đăng",
    "role": "Platform engineering",
    "bio": "Connects rights records to the systems that retrieve and use governed content.",
    "image": "/team-portraits/to-hai-dang.jpg"
  },
  {
    "name": "Đinh Thanh Huyền",
    "role": "Research & design",
    "bio": "Designs the review experience for people resolving an unclear source or permission.",
    "image": "/team-portraits/dinh-thanh-huyen.jpg"
  }
];

export function Team({ standalone = false, showPageLink = false }) {
  const Heading = standalone ? "h1" : "h2";
  useEffect(() => {
    if (!window.location.hash.endsWith("#team")) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById("team")?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="portfolio-team team-consentwaypoint" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Ho Chi Minh City, Vietnam</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the Consent Waypoint team</Heading>
          <p>Policy, research, and engineering meet at the source record.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {showPageLink && <p className="portfolio-team-page-link"><a href="/team">View the Team page</a></p>}
        <p className="portfolio-team-note">Illustrative team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
