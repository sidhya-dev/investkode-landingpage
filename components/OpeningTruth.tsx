import React from "react";

export default function OpeningTruth() {
  return (
    <section className="opening-truth" id="opening-truth">
      <div className="container">
        <div className="mission-grid">
          <div>
            <div className="section-label">The Opening Truth</div>
            <h2 className="section-title text-[clamp(1.5rem,3.5vw,2rem)]">
              Investment intelligence today is not evenly distributed.
            </h2>
            <p className="truth-body">
              Large institutions, corporates, and professional investors operate
              with access to decades of investment banking expertise, deep
              research teams, and disciplined frameworks.
            </p>
            <p className="truth-body">
              Retail investors, on the other hand, participate in the same
              markets &mdash; but without access to the same quality of thinking
              or knowledge.
            </p>
            <p className="truth-body">
              This is not because retail investors lack interest or intent.
              It&apos;s because the intelligence itself has never been designed
              for them.
            </p>
            <p className="truth-body">
              This inequality quietly compounds &mdash; year after year &mdash;
              and leads to a very low equity asset base for Indian investors as a
              percentage of their financial assets.
            </p>
            <div className="truth-quote">
              &ldquo;People invest when they understand. People stay away when
              they don&apos;t.&rdquo;
            </div>
          </div>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=700&q=80&auto=format&fit=crop"
              alt="Investment inequality"
              className="w-full max-h-[380px] object-cover rounded-2xl border border-[var(--border)] block mb-6 shadow-sm"
            />
            <h2
              className="section-title text-[clamp(1.4rem,3.2vw,2rem)] pt-6 mt-6 border-t border-[var(--border)]"
            >
              This is not a behavioural problem.
              <br /> This is a{" "}
              <span style={{ color: "var(--accent2)" }}>
                structural intelligence problem.
              </span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
