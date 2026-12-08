import Link from "next/link";

const feedbackUrl = "https://forms.gle/xeuP8LWLWy1KVddF9";

export default function Home() {
  return (
    <div className="landing-page">
      <section className="landing-hero">
        <div className="landing-copy">
          <div className="pattern-label">
            <span>SPPU · 2024 Pattern</span>
            <span className="label-dot" aria-hidden="true" />
            <span>Made for students by the student</span>
          </div>
          <h1>
            Your next
            <br />
            study session,
            <br />
            <em>sorted.</em>
          </h1>
          <p className="landing-intro">
            Notes, previous-year papers and practicals, gathered in one calm
            corner of the internet. Find what you need, then get on with it.
          </p>
          <Link className="button landing-cta" href="/browse">
            Get started <span aria-hidden="true">→</span>
          </Link>
          <p className="hero-note">
            Open now: Computer Engineering · Second Year · Semester 3.
            <br />
            First Year is shared across branches.
          </p>
        </div>

        <aside className="landing-illustration" aria-label="Study materials available">
          <div className="illustration-top">
            <span>THE STUDY SHELF</span>
            <span className="illustration-stamp">24</span>
          </div>
          <p className="illustration-title">A good place to begin.</p>
          <div className="shelf-line">
            <span className="shelf-index">01</span>
            <span>
              <strong>First Year</strong>
              <small>Shared across engineering branches</small>
            </span>
            <span className="shelf-status">FE</span>
          </div>
          <div className="shelf-line">
            <span className="shelf-index">02</span>
            <span>
              <strong>Computer Engineering</strong>
              <small>SE/TE/BE · Semester 3/4/5/6/8</small>
            </span>
            <span className="shelf-status">CE</span>
          </div>
          <div className="shelf-line">
            <span className="shelf-index">02</span>
            <span>
              <strong>Information Technology Engineering</strong>
              <small>SE/TE/BE · Semester 3/4/5/6/8</small>
            </span>
            <span className="shelf-status">IT</span>
          </div>
          <div className="shelf-line">
            <span className="shelf-index">03</span>
            <span>
              <strong>Electronics & Telecommunication Engineering</strong>
              <small>SE/TE/BE · Semester 3/4/5/6/8</small>
            </span>
            <span className="shelf-status">E&TC</span>
          </div>
          <div className="illustration-foot">
            Pick a subject. Find the material. Take it from there.
          </div>
          <span className="illustration-orbit" aria-hidden="true" />
        </aside>
      </section>

      <section className="landing-details" aria-labelledby="how-it-works">
        <div className="landing-section-heading">
          <span className="section-kicker">A small start, built to grow</span>
          <h2 id="how-it-works">Less searching. More studying.</h2>
        </div>
        <div className="landing-card-grid">
          <article className="landing-card">
            <span className="landing-card-number">01 / FIND</span>
            <h3>Choose your year</h3>
            <p>
              Pick the 2024 pattern, then choose your branch, year and semester.
            </p>
          </article>
          <article className="landing-card">
            <span className="landing-card-number">02 / PICK</span>
            <h3>Open a subject</h3>
            <p>
              Notes, previous-year papers and practicals live together under
              each subject.
            </p>
          </article>
          <article className="landing-card">
            <span className="landing-card-number">03 / STUDY</span>
            <h3>Go at your pace</h3>
            <p>
              No sign-in and no complicated setup. Just the material you came
              looking for.
            </p>
          </article>
        </div>
      </section>

      <section className="feedback-panel">
        <div>
          <span className="section-kicker">Help shape the shelf</span>
          <h2>Missing something?</h2>
          <p>
            Tell us what subject, paper or correction would make this more
            useful for your next study session.
          </p>
        </div>
        <a
          className="button feedback-button"
          href={feedbackUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Share feedback <span aria-hidden="true">↗</span>
        </a>
      </section>


      {/* FOOTER */}
      <section className="footer">
        <div>
          <span>OneNightRush-SPPU</span>
          <p>Free question papers, Free question papers, solutions, unit notes and syllabus for SPPU engineering students, FE to BE</p>
          <div className="footer-socials">
            <a
              className="footer-social-link"
              href="https://www.instagram.com/onenightrush.sppu?gwpx=aGtpZGY4MnM2eWQ2"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit OneNightRush on Instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle className="instagram-dot" cx="18" cy="6" r="1" />
              </svg>
              <span>Instagram</span>
            </a>
          </div>
        </div>
        <div>
          <h3>Papers & Notes</h3>
          <span>Question Papers</span>
          <span>Unitwise Notes</span>
          <span>Syllabus - 2024 Pattern</span>
          <span>Reference Book</span>
          <span>Question Bank & IMP question</span>
        </div>

        <div>
          <h3>Branches</h3>
          <span>First Year (FE)</span>
          <span>Compurter Engineering</span>
          <span>AI & Data Science</span>
          <span>Information Technology</span>
          <span>E & TC</span>
          <span>Mechanical Engineering</span>
          <span>Civil Engineering</span>
          <span>Mechatronics Engineering</span>
        </div>

        <div>
          <h3>OneNightRush-SPPU</h3>
          <Link className="footer-link" href="/browse">
            Browse subjects
          </Link>
          <a className="footer-link" href="/">
            About
          </a>
          <a className="footer-link" href="mailto:onenightrush@gmail.com">
            Contact
          </a>
        </div>
        <a
          className="footer-whatsapp"
          href="https://whatsapp.com/channel/0029VbEXKvu2UPBKuwNVSP0F"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="footer-whatsapp-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4.1A8 8 0 1 1 20 11.6Z" />
              <path d="M9 8.5c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .6.4.7 1.1 1.4 1.9 1.8.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.7-2 .5-1.1-.3-2.4-.9-3.7-2.2-1.1-1.1-1.9-2.5-2.1-3.5-.2-.8.1-1.5.6-2Z" />
            </svg>
          </span>
          <span className="footer-whatsapp-copy">
            <strong>Join our WhatsApp Channel</strong>
            <span>Get the latest study material and updates.</span>
          </span>
          <span className="footer-whatsapp-arrow" aria-hidden="true">↗</span>
        </a>
      </section>
    </div>
  );
}
