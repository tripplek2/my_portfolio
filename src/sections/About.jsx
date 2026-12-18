export default function About() {
  return (
    <section
      className="about-section"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="about-heading-row">
        <p className="section-kicker">
          <span className="about-index">01</span>
          About
        </p>

        <p className="about-heading-note">
          Software engineering <span aria-hidden="true">×</span>{" "}
          horticultural production
        </p>
      </div>

      <div className="about-layout">
        <div className="about-copy">
          <h2 id="about-title">
            Bringing field experience to{" "}
            <span>full-stack development.</span>
          </h2>

          <p className="about-lead">
            I’m Kelvin Korir, a software developer in Kenya focused on web
            applications and backend systems.
          </p>

          <p>
            My development work centers on Python, Flask, React, and SQL. I
            completed the Software Engineering Hybrid Programme at Moringa
            School in 2026.
          </p>

          <p>
            Before moving into software, I earned a Diploma in Horticultural
            Production from Meru University and gained practical experience in
            rose production and greenhouse operations. I bring that experience
            alongside my software training as I build digital projects.
          </p>
        </div>

        <aside
          className="about-profile-card"
          aria-label="Development focus and professional background"
        >
          <div className="about-profile-card__header">
            <span>PROFILE / 01</span>
            <span className="about-location">
              <i aria-hidden="true" />
              Kenya
            </span>
          </div>

          <div className="about-profile-visual" aria-hidden="true">
            <span className="about-orbit about-orbit--outer" />
            <span className="about-orbit about-orbit--inner" />
            <span className="about-monogram">KK</span>
            <span className="about-visual-caption">FIELD TO FULL STACK</span>
          </div>

          <div className="about-fact">
            <span>DEVELOPMENT FOCUS</span>
            <strong>Full-stack web development</strong>
            <small>Python · Flask · React · SQL</small>
          </div>

          <div className="about-fact">
            <span>PROFESSIONAL BACKGROUND</span>
            <strong>Horticultural production</strong>
            <small>Diploma · Rose &amp; greenhouse operations</small>
          </div>
        </aside>
      </div>
    </section>
  );
}