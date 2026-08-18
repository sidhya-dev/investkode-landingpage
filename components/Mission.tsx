import React from "react";

export default function Mission() {
  return (
    <section className="mission" id="mission">
      <div className="container">
        <div className="mission-grid">
          <div>
            <div className="section-label">The Problem We&apos;re Solving</div>
            <h2 className="section-title">
              The information gap is the wealth gap.
            </h2>
            <p className="truth-body">
              Our core mission is simple &mdash; we want to democratize
              institutional-grade equity research and investment through the
              power of Human + AI intelligence &mdash; the frameworks, insights,
              and patterns that drive smart decisions.
            </p>
            <div className="truth-quote">
              &ldquo;What we are building is not another investing app. We are
              building an intelligence layer.&rdquo;
            </div>
            <p className="truth-body">
              InvestKode AI combines 100+ years of investment banking &amp;
              equity research expertise &mdash; Human experts validate and
              contextualize insights; Advanced Algorithms accelerate analysis
              and personalize information.
            </p>
            <p className="truth-body">
              If institutional research can move billions for corporates,
              imagine what it can do when simplified for millions.
            </p>
            <p
              className="truth-body"
              style={{
                fontWeight: 700,
                color: "var(--text)",
                fontSize: "1.05rem",
              }}
            >
              That is InvestKode AI.
            </p>
            <div className="truth-quote">
              &ldquo;We don&apos;t tell users what to buy. We teach them how
              institutions think, so that they are fully equipped to take the
              best investment decisions.&rdquo;
            </div>
          </div>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700&q=80&auto=format&fit=crop"
              alt="Vision and Mission planning"
              className="w-full max-h-[380px] object-cover rounded-2xl border border-[var(--border)] block mb-8 shadow-sm"
            />
            <div className="stat-block">
              <div className="stat">
                <div className="stat-num">9Cr+</div>
                <div className="stat-desc">
                  Registered retail investors in India on NSE &mdash; the
                  fastest-growing investor base in the world
                </div>
              </div>
              <div className="stat">
                <div className="stat-num">&#8377;50L+/yr</div>
                <div className="stat-desc">
                  What a top-tier PMS or institutional research subscription
                  costs &mdash; inaccessible to 99% of investors
                </div>
              </div>
              <div className="stat">
                <div className="stat-num">Day 1</div>
                <div className="stat-desc">
                  You&apos;d be joining at the very beginning &mdash; shaping the
                  product, culture, and direction
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
