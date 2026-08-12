import { useEffect, useRef } from "react";
import Network from "../Network";

function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero) return;

    const handleMouseMove = (event) => {
      const rect = hero.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const moveX = (x / rect.width - 0.5) * 2;
      const moveY = (y / rect.height - 0.5) * 2;

      hero.style.setProperty("--mouse-x", `${x}px`);
      hero.style.setProperty("--mouse-y", `${y}px`);
      hero.style.setProperty("--move-x", moveX);
      hero.style.setProperty("--move-y", moveY);
    };

    hero.addEventListener("mousemove", handleMouseMove);

    return () => {
      hero.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-visual">
        <Network />
      </div>

      <nav className="hero-nav">
        <span className="logo">EXODUS®</span>
        <span className="year">2026</span>
      </nav>

      <div className="hero-content">
        <p className="eyebrow">
          DIGITAL CREATOR - WEB DEVELOPER
        </p>

        <h1>
          <span className="kinetic-text-top">
            I BUILD
          </span>

          <br />

          <span className="kinetic-text-bottom">
            THE <br/>INTERNET.
          </span>
        </h1>

        <div className="hero-statement">
          <span className="statement-line"></span>

          <p>
            The Internet is Alive.
          </p>
        </div>

        <p className="hero-description">
          I create digital experiences where
          technology, motion and interaction
          come together.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            VIEW MY WORK
            <span>↗</span>
          </a>

          <a href="#contact" className="secondary-button">
            LET'S BUILD
            <span>↗</span>
          </a>
        </div>
      </div>

      <div className="hero-bottom">
        <div className="hero-stack">
          <span>REACT</span>
          <span>JAVASCRIPT</span>
          <span>MOTION</span>
          <span>INTERACTION</span>
        </div>

        <div className="scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-arrow">↓</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;