import React from "react";

export default function OpenRoles() {
  return (
    <section
      id="roles"
      style={{
        background: "var(--bg2)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="container">
        <div className="section-label">Open Roles</div>
        <h2 className="section-title">We&apos;re looking for builders.</h2>
        <p className="section-sub">
          We&apos;re looking for curious, driven interns ready to build at the
          intersection of AI and financial markets. Start date: 25 Mar &ndash; 1
          Apr 2026.
        </p>
        <div className="roles-list">
          <a
            href="https://internshala.com/internship/detail/work-from-home-ux-ui-design-internship-at-investcode-private-limited1772698831"
            target="_blank"
            rel="noopener noreferrer"
            className="role-item"
          >
            <div className="role-left">
              <div className="role-title">UI/UX Developer Intern</div>
              <div className="role-tags">
                <span className="tag">Internship</span>
                <span className="tag">Work From Home</span>
                <span className="tag">3 Months</span>
                <span className="tag">Figma</span>
                <span className="tag">Wireframing</span>
                <span className="tag">Design Systems</span>
              </div>
            </div>
            <div className="role-arrow">Apply on Internshala &#8599;</div>
          </a>
          <a
            href="https://internshala.com/internship/detail/work-from-home-backend-development-internship-at-investcode-private-limited1772699725"
            target="_blank"
            rel="noopener noreferrer"
            className="role-item"
          >
            <div className="role-left">
              <div className="role-title">
                Backend Developer Intern &mdash; FastAPI | PostgreSQL |
                Real-Time Systems
              </div>
              <div className="role-tags">
                <span className="tag">Internship</span>
                <span className="tag">Work From Home</span>
                <span className="tag">3 Months</span>
                <span className="tag">Python</span>
                <span className="tag">FastAPI</span>
                <span className="tag">PostgreSQL</span>
                <span className="tag">Docker</span>
                <span className="tag">WebSockets</span>
              </div>
            </div>
            <div className="role-arrow">Apply on Internshala &#8599;</div>
          </a>
        </div>
      </div>
    </section>
  );
}
