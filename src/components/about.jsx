import React from "react";

function About() {
  const team = [
    {
      name: "Alex Hernandez",
      initials: "AH",
      role: "Team Lead & Backend Developer"
    },
    {
      name: "Mebrahtu Asfaha",
      initials: "MA",
      role: "Frontend Developer & GitHub Maintainer"
    },
    {
      name: "Rubi Torres",
      initials: "RT",
      role: "Frontend Developer & Documentation"
    }
  ];

  return (
    <section className="about-section" id="about">

      <p className="section-label">GET TO KNOW US</p>

      <h2>About AI Advice Nurse</h2>

      <p className="about-description">
        AI Advice Nurse is an educational capstone project
        designed to explore how artificial intelligence can
        make general health information more accessible
        and understandable.
      </p>

      <div className="about-cards">

        <div className="about-card">
          <h3>Our Purpose</h3>
          <p>
            To provide source-supported educational information
            about common colds, flu, allergies, and minor
            cuts and scrapes.
          </p>
        </div>

        <div className="about-card">
          <h3>Our Approach</h3>
          <p>
            We combine Generative AI, Retrieval-Augmented
            Generation (RAG), and safety safeguards to
            generate educational health information.
          </p>
        </div>

      </div>

      <h2 className="team-heading">Meet Our Team</h2>

      <div className="team-cards">
        {team.map(member => (
          <div className="team-card" key={member.name}>

            <div className="team-avatar" aria-hidden="true">
              {member.initials}
            </div>

            <h3>{member.name}</h3>
            <p>{member.role}</p>

          </div>
        ))}
      </div>

    </section>
  );
}

export default About;