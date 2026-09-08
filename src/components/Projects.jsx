import "./Projects.css";

import dewatech from "../assets/projects/dewatech.png";
import maraMari from "../assets/projects/mara-mari.png";
import outpouring from "../assets/projects/outpouring.png";
import tof from "../assets/projects/tof.png";
import uncleMoore from "../assets/projects/uncle-moore.png";

const projects = [
  {
    number: "01",
    title: "DEWATECH",
    category: "REAL ESTATE / BRAND EXPERIENCE",
    description:
      "A modern digital experience designed and built for Dewatech, a Real Estate and project managment, focused on strong visual presentation, interaction and a polished web experience.",
    image: dewatech,
    link: "https://dewatech.vercel.app/",
  },

  {
    number: "02",
    title: "MARA MARI",
    category: "FOOD / BRAND EXPERIENCE",
    description:
      "A cinematic hero experience designed and built for Mara-Mari, a UAE-based juice brand, focused on bold visuals, motion and product storytelling.",
    image: maraMari,
    link: "https://mara-mari.vercel.app/",
  },
  {
    number: "03",
    title: "THE OUTPOURING",
    category: "EVENT / DIGITAL EXPERIENCE",
    description:
      "A complete digital experience built for The Outpouring, featuring event registration, QR check-in and an interactive attendee experience.",
    image: outpouring,
    link: "https://the-outpouring-fqrf.vercel.app/",
  },
  {
    number: "04",
    title: "TOF LUXURY",
    category: "E-COMMERCE / BRAND EXPERIENCE",
    description:
      "A premium fashion storefront designed around luxury, strong visual presentation and a smooth browsing experience.",
    image: tof,
    link: "https://exodus08-web.github.io/TOF-Luxury-website/",
  },
  {
    number: "05",
    title: "UNCLE MOORE MOTION",
    category: "AUTOMOTIVE / WEB EXPERIENCE",
    description:
      "A cinematic automotive website created to showcase vehicles through bold visuals, motion and an immersive browsing experience.",
    image: uncleMoore,
    link: "https://exodus08-web.github.io/Uncle-Moore-Motion/",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">

      {/* HEADER */}
      <div className="projects-header">
        <span>02</span>
        <span>SELECTED PROJECTS</span>
        <span>03 WORKS</span>
      </div>

      {/* INTRO */}
      <div className="projects-intro">
        <p>SELECTED WORK</p>

        <h2>
          Things I&apos;ve
          <br />
          built.
        </h2>

        <p className="projects-intro-text">
          A selection of digital experiences I&apos;ve designed and built
          through code, interaction and visual storytelling.
        </p>
      </div>

      {/* SLIDER HINT */}
      <div className="projects-hint">
        <span>SWIPE TO EXPLORE</span>
        <span className="projects-hint-line"></span>
        <span className="projects-hint-arrow">→</span>
      </div>

      {/* PROJECT CARDS */}
      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>

            <div className="project-top">
              <span>{project.number}</span>
              <span>{project.category}</span>
            </div>

            {/* WEBSITE PREVIEW */}
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="project-screen"
            >
              <div className="screen-bar">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="screen-content">
                <img
                  src={project.image}
                  alt={project.title}
                />
              </div>

              <div className="project-overlay">
                VIEW PROJECT ↗
              </div>
            </a>

            {/* PROJECT INFORMATION */}
            <div className="project-info">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                EXPLORE PROJECT
              </a>
            </div>

          </article>
        ))}
      </div>

      {/* MORE WORK / CONTACT CTA */}
      <div className="projects-footer">

        <div className="projects-footer-text">
          <span>MORE WORK</span>

          <p>
            I&apos;ve also built mobile interfaces, fintech experiences,
            crypto dashboards, productivity tools, landing pages,
            e-commerce platforms and other digital products.
          </p>
        </div>

        <a href="#contact" className="projects-contact-link">
          WORK WITH ME
        </a>

      </div>

    </section>
  );
}

export default Projects;