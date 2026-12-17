import {
  FaArrowRight,
  FaCheck,
  FaClock,
  FaLayerGroup,
  FaWandMagicSparkles,
} from "react-icons/fa6";
import { Link } from "react-router-dom";

const LandingPage = () => (
  <div className="landing-page">
    <section className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow">
          <FaWandMagicSparkles /> YOUR STUDY SIDEKICK
        </p>
        <h1>
          Make your <em>next step</em> feel easy.
        </h1>
        <p className="hero-text">
          Tasky is a simple, cheerful space for college students to turn busy
          days into clear, manageable tasks.
        </p>
        <div className="hero-actions">
          <Link className="button" to="/create-account">
            Get started free <FaArrowRight />
          </Link>
          <Link className="text-link" to="/login">
            I already have an account
          </Link>
        </div>
        <div className="mini-proof">
          <span>
            <FaCheck />
          </span>
          <p>
            <strong>Small wins count.</strong>
            <br />
            One clear task at a time.
          </p>
        </div>
      </div>
      <div className="hero-visual">
        <div className="sun-shape" />
        <div className="hero-note note-one">
          Assignment
          <br />
          <strong>Done ✓</strong>
        </div>
        <div className="hero-note note-two">Read chapter 4</div>
        <div className="visual-card">
          <div className="visual-card-top">
            <span>Today’s focus</span>
            <i />
          </div>
          <h3>Finish project notes</h3>
          <p>Break it down. Start small.</p>
          <div className="progress-track">
            <span />
          </div>
          <small>One step closer</small>
        </div>
        <div className="check-orbit">
          <FaCheck />
        </div>
      </div>
    </section>
    <section className="feature-section">
      <div>
        <p className="eyebrow">MADE FOR REAL STUDENT DAYS</p>
        <h2>Simple enough to use every day.</h2>
      </div>
      <div className="feature-grid">
        <article>
          <span className="feature-icon purple">
            <FaLayerGroup />
          </span>
          <h3>One calm workspace</h3>
          <p>
            Keep class work, personal goals, and reminders together without the
            clutter.
          </p>
        </article>
        <article>
          <span className="feature-icon orange">
            <FaClock />
          </span>
          <h3>Focus on now</h3>
          <p>
            See what is still in progress, then move it to done when you are
            ready.
          </p>
        </article>
        <article>
          <span className="feature-icon green">
            <FaCheck />
          </span>
          <h3>Celebrate progress</h3>
          <p>
            Every checked task becomes a visible reminder that you are getting
            things done.
          </p>
        </article>
      </div>
    </section>
  </div>
);

export default LandingPage;
