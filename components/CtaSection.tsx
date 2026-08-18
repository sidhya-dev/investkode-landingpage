import React from "react";

export default function CtaSection() {
  return (
    <section className="cta-section" id="apply">
      <div className="cta-box">
        <h2>Ready to build with us?</h2>
        <p>
          Apply directly on Internshala for your preferred role. We&apos;re
          looking for curious, driven interns ready to make an impact from Day 1.
        </p>
        <div className="flex flex-col gap-3.5 items-center w-full">
          <a
            href="https://internshala.com/internship/detail/work-from-home-backend-development-internship-at-investcode-private-limited1772699725"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full sm:w-auto text-center justify-center !text-base !py-3.5 !px-8"
          >
            Apply &mdash; Backend Developer Intern
          </a>
          <a
            href="https://internshala.com/internship/detail/work-from-home-ux-ui-design-internship-at-investcode-private-limited1772698831"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full sm:w-auto text-center justify-center !text-base !py-3.5 !px-8 !bg-transparent !border !border-[rgba(249,115,22,0.5)] !text-[var(--accent2)] hover:!bg-[rgba(249,115,22,0.06)]"
          >
            Apply &mdash; UI/UX Designer Intern
          </a>
        </div>
      </div>
    </section>
  );
}
