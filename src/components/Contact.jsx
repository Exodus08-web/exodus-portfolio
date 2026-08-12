import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-header">
        <span>04</span>
        <span>LET&apos;S BUILD</span>
        <span>OPEN TO WORK</span>
      </div>

      <div className="contact-main">
        <div className="contact-intro">
          <p className="contact-eyebrow">HAVE AN IDEA?</p>

          <h2>
            LET&apos;S
            <br />
            BUILD
            <br />
            SOMETHING.
          </h2>
        </div>

        <div className="contact-side">
          <p>
            Have a website, digital product or idea that needs to exist
            online? Tell me what you&apos;re building. Let&apos;s turn the
            idea into something people actually remember.
          </p>

          <a
            href="mailto:helloexodus.dev@gmail.com"
            className="contact-email"
          >
            <span>EMAIL ME</span>
            <span>↗</span>
          </a>
        </div>
      </div>

      {/* CONTACT CHANNELS */}

      <div className="contact-actions">

        {/* WHATSAPP */}

        <a
          href="https://wa.me/2348126225850"
          target="_blank"
          rel="noreferrer"
          className="contact-card whatsapp-card"
        >
          <div className="contact-card-top">
            <div className="contact-icon whatsapp-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M20.5 3.5A11.9 11.9 0 0 0 12.03 0C5.43 0 .06 5.37.06 11.97c0 2.11.55 4.17 1.6 5.98L0 24l6.2-1.63a11.95 11.95 0 0 0 5.83 1.5h.01c6.6 0 11.96-5.37 11.96-11.97 0-3.2-1.24-6.2-3.5-8.4ZM12.04 21.9h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.68.97.98-3.59-.23-.37a9.9 9.9 0 1 1 8.35 4.58Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.2 5.09 4.49.71.31 1.26.5 1.69.64.71.23 1.35.2 1.86.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"
                />
              </svg>
            </div>

            <span className="contact-arrow">↗</span>
          </div>

          <div className="contact-card-info">
            <span>WHATSAPP</span>
            <p>Start a conversation</p>
          </div>

          <div className="contact-card-footer">
            <span>AVAILABLE FOR PROJECTS</span>
          </div>
        </a>


        {/* EMAIL */}

        <a
          href="mailto:helloexodus.dev@gmail.com"
          className="contact-card email-card"
        >
          <div className="contact-card-top">
            <div className="contact-icon email-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2.5 5.5h19v13h-19z" />
                <path d="m3 6 9 7 9-7" />
              </svg>
            </div>

            <span className="contact-arrow">↗</span>
          </div>

          <div className="contact-card-info">
            <span>EMAIL</span>
            <p>helloexodus.dev@gmail.com</p>
          </div>

          <div className="contact-card-footer">
            <span>SEND AN INQUIRY</span>
          </div>
        </a>


        {/* X */}

        <a
          href="https://x.com/mi98510"
          target="_blank"
          rel="noreferrer"
          className="contact-card x-card"
        >
          <div className="contact-card-top">
            <div className="contact-icon x-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.9 2h3.68l-8.04 9.19L24 22h-7.41l-5.8-7.58L4.17 22H.49l8.6-9.83L0 2h7.6l5.24 6.93L18.9 2Zm-1.29 17.82h2.04L6.48 4.06H4.29l13.32 15.76Z" />
              </svg>
            </div>

            <span className="contact-arrow">↗</span>
          </div>

          <div className="contact-card-info">
            <span>X / TWITTER</span>
            <p>@mi98510</p>
          </div>

          <div className="contact-card-footer">
            <span>FOLLOW THE JOURNEY</span>
          </div>
        </a>


        {/* INSTAGRAM */}

        <a
          href="https://www.instagram.com/helloexodus_/"
          target="_blank"
          rel="noreferrer"
          className="contact-card instagram-card"
        >
          <div className="contact-card-top">
            <div className="contact-icon instagram-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  ry="5"
                />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  className="instagram-dot"
                />
              </svg>
            </div>

            <span className="contact-arrow">↗</span>
          </div>

          <div className="contact-card-info">
            <span>INSTAGRAM</span>
            <p>@helloexodus_</p>
          </div>

          <div className="contact-card-footer">
            <span>SEE MORE OF MY WORK</span>
          </div>
        </a>

      </div>


      <div className="contact-footer">
        <span>EXODUS® — 2026</span>
        <span>BUILDING FOR THE WEB</span>
        <span>© ALL RIGHTS RESERVED</span>
      </div>
    </section>
  );
}

export default Contact;