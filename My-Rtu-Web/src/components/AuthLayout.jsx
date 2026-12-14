import React from "react";
import {
  FiBookOpen,
  FiCheck,
  FiFileText,
  FiLayers,
  FiTarget,
} from "react-icons/fi";
import "./AuthLayout.css";

const features = [
  { icon: FiFileText, text: "Access previous year question papers" },
  { icon: FiLayers, text: "Explore notes and study materials" },
  { icon: FiTarget, text: "Prepare smarter for university exams" },
];

function AuthLayout({ children }) {
  return (
    <main className="auth-shell">
      <section className="auth-story" aria-label="About RTU Study Verse">
        <div className="auth-story-inner">
          <div className="auth-brand">
            <span className="auth-brand-mark"><FiBookOpen aria-hidden="true" /></span>
            <span>RTU Study <strong>Verse</strong></span>
          </div>

          <div className="auth-story-copy">
            <p className="auth-eyebrow"><span /> YOUR CAMPUS, IN ONE PLACE</p>
            <h1>Your Academic Journey Starts Here.</h1>
            <p className="auth-story-description">
              Everything you need to learn, prepare, and succeed in your RTU
              journey.
            </p>

            <ul className="auth-feature-list">
              {features.map((feature) => (
                <li key={feature.text}>
                  <span className="auth-feature-icon">
                    {React.createElement(feature.icon, { "aria-hidden": true })}
                  </span>
                  {feature.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="auth-study-card" aria-label="Study progress illustration">
            <div className="study-card-top">
              <span className="study-card-icon"><FiBookOpen aria-hidden="true" /></span>
              <span className="study-card-label">YOUR STUDY SPACE</span>
              <span className="study-card-live"><i /> IN PROGRESS</span>
            </div>
            <div className="study-card-content">
              <div>
                <span className="study-card-kicker">SEMESTER 04 · COMPUTER SCIENCE</span>
                <h2>One step closer<br />to your goals.</h2>
              </div>
              <div className="study-progress-wrap">
                <div className="study-progress-label"><span>Study momentum</span><strong>78%</strong></div>
                <div className="study-progress"><span /></div>
              </div>
            </div>
            <div className="study-card-bottom">
              <span><FiCheck aria-hidden="true" /> Notes ready when you are</span>
              <span className="study-card-sparkle">✦</span>
            </div>
          </div>

          <p className="auth-story-footnote">
            A little more prepared, every day.
          </p>
        </div>
        <span className="auth-orbit auth-orbit-one" aria-hidden="true" />
        <span className="auth-orbit auth-orbit-two" aria-hidden="true" />
      </section>

      <section className="auth-panel">
        <div className="auth-panel-mobile-brand">
          <span className="auth-brand-mark"><FiBookOpen aria-hidden="true" /></span>
          <span>RTU Study <strong>Verse</strong></span>
        </div>
        <div className="auth-panel-content">{children}</div>
        <p className="auth-panel-footer">© {new Date().getFullYear()} RTU Study Verse</p>
      </section>
    </main>
  );
}

export default AuthLayout;
