function About() {
  return (
    <section className="about" id="about">

      <div className="about-top">
        <span className="section-number">
          01
        </span>

        <span className="section-label">
          ABOUT
        </span>
      </div>

      <div className="about-main">

        <div className="about-heading">

          <p className="about-small">
            INTERNET BUILDER
          </p>

          <h2>
            I BUILD
            <br />
            WHAT PEOPLE
            <br />
            EXPERIENCE.
          </h2>

        </div>

        <div className="about-description">

          <p>
            I'm a developer focused on building
            digital experiences that feel different
            from the moment you interact with them.
          </p>

          <p>
            I combine code, interaction, motion
            and visual thinking to turn ideas into
            experiences people can actually feel.
          </p>

          <a
            href="#projects"
            className="about-link"
          >
            SEE WHAT I'VE BUILT
            <span>↗</span>
          </a>

        </div>

      </div>

      <div className="about-results">

        <div className="result">
          <strong>01</strong>
          <span>IDEA → EXPERIENCE</span>
        </div>

        <div className="result">
          <strong>02</strong>
          <span>CODE → INTERACTION</span>
        </div>

        <div className="result">
          <strong>03</strong>
          <span>DESIGN → EMOTION</span>
        </div>

        <div className="result">
          <strong>04</strong>
          <span>WEB → ALIVE</span>
        </div>

      </div>

      <div className="about-bottom">

        <span>TOOLS I BUILD WITH</span>

        <div className="about-stack">
          <span>JAVASCRIPT</span>
          <span>REACT</span>
          <span>VITE</span>
          <span>TAILWIND</span>
          <span>SUPABASE</span>
          <span>GIT</span>
        </div>

      </div>

    </section>
  );
}

export default About;