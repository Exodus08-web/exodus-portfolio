import "./MoreWork.css";

const moreWork = [
  {
    title: "WALK IN LIGHT",
    type: "HABIT / DISCIPLINE",
    description:
      "A mobile-first discipline experience built around habits, streaks, accountability and helping users stay consistent.",
    visual: "habit",
    status: "PRIVATE PROJECT",
  },
  {
    title: "FINBACK",
    type: "FINTECH / MOBILE BANKING",
    description:
      "A mobile banking interface designed around clear financial flows, account management and an intuitive everyday banking experience.",
    visual: "banking",
    status: "PRIVATE PROJECT",
  },
  {
    title: "NOVACRYPTO",
    type: "CRYPTO / MARKET MONITORING",
    description:
      "A crypto market monitoring experience focused on real-time prices, coin movement and understanding market activity.",
    visual: "crypto",
    status: "PRIVATE PROJECT",
  },
  {
    title: "DASHBOARD SYSTEMS",
    type: "DATA / ANALYTICS",
    description:
      "Interactive dashboards built around metrics, data visualization and making complex information easier to understand.",
    visual: "dashboard",
    status: "SELECTED EXPERIMENT",
  },
  {
    title: "BUSINESS PLATFORMS",
    type: "WEB / PRODUCT",
    description:
      "Web platforms designed around forms, user flows, structured information and practical business needs.",
    visual: "business",
    status: "SELECTED WORK",
  },
  {
    title: "LANDING EXPERIENCES",
    type: "BRAND / MARKETING",
    description:
      "Responsive landing experiences focused on strong visual identity, interaction, motion and clear communication.",
    visual: "landing",
    status: "SELECTED WORK",
  },
];

function MoreWork() {
  return (
    <section className="more-work">

      <div className="more-work-header">
        <div>
          <span className="more-work-number">03</span>
          <span className="more-work-label">MORE BUILT</span>
        </div>

        <span className="more-work-count">+ MANY MORE</span>
      </div>

      <div className="more-work-intro">
        <p>BEYOND THE FEATURED WORK</p>

        <h2>
          More things
          <br />
          I&apos;ve built.
        </h2>

        <p className="more-work-description">
          Not everything I build lives on the public internet.
          Some are private projects, experiments and products
          still evolving.
        </p>
      </div>

      <div className="more-work-grid">

        {moreWork.map((work) => (
          <article className="more-work-card" key={work.title}>

            <div className={`more-work-visual ${work.visual}`}>

              {work.visual === "habit" && (
                <div className="habit-ui">
                  <span className="visual-small">TODAY</span>

                  <strong>12</strong>

                  <span className="visual-caption">
                    DAY STREAK
                  </span>

                  <div className="habit-bars">
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                </div>
              )}

              {work.visual === "banking" && (
                <div className="banking-ui">
                  <span className="visual-small">AVAILABLE BALANCE</span>

                  <strong>$24,580.42</strong>

                  <div className="bank-line"></div>

                  <div className="bank-transactions">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              )}

              {work.visual === "crypto" && (
                <div className="crypto-ui">
                  <span className="visual-small">MARKET MOVEMENT</span>

                  <strong>BTC / USD</strong>

                  <div className="crypto-price">
                    $67,842
                  </div>

                  <svg
                    viewBox="0 0 400 140"
                    preserveAspectRatio="none"
                  >
                    <polyline
                      points="0,110 40,100 75,108 110,65 145,78 180,42 215,55 250,30 290,52 330,20 365,35 400,8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              )}

              {work.visual === "dashboard" && (
                <div className="dashboard-ui">
                  <span className="visual-small">OVERVIEW</span>

                  <div className="dashboard-number">
                    84.7%
                  </div>

                  <div className="dashboard-bars">
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                </div>
              )}

              {work.visual === "business" && (
                <div className="business-ui">
                  <span className="visual-small">
                    BUSINESS PLATFORM
                  </span>

                  <div className="business-box">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <strong>
                    SYSTEM / FLOW
                  </strong>
                </div>
              )}

              {work.visual === "landing" && (
                <div className="landing-ui">
                  <span className="landing-line"></span>
                  <strong>
                    BUILD
                    <br />
                    SOMETHING
                    <br />
                    MEMORABLE.
                  </strong>

                  <span className="landing-button">
                    EXPLORE ↗
                  </span>
                </div>
              )}

            </div>

            <div className="more-work-info">

              <div className="more-work-meta">
                <span>{work.type}</span>
                <span>{work.status}</span>
              </div>

              <h3>{work.title}</h3>

              <p>{work.description}</p>

            </div>

          </article>
        ))}

      </div>

      <div className="more-work-footer">
        <span>AND MANY MORE</span>

        <p>
          Interfaces, experiments, websites, products
          and ideas still being brought to life.
        </p>
      </div>

    </section>
  );
}

export default MoreWork;