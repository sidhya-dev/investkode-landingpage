import React from "react";

export default function Values() {
  return (
    <section>
      <div className="container">
        <div className="section-label">How We Work</div>
        <h2 className="section-title">Our operating principles.</h2>
        <p className="section-sub">
          The six values that define how we think, build, and show up every day.
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1543269865-cbf427effbad?w=1200&q=80&auto=format&fit=crop"
          alt="How we work at InvestKode AI"
          className="w-full h-[380px] sm:h-[450px] md:h-[500px] object-cover rounded-2xl border border-[var(--border)] block mb-16 shadow-sm"
        />
        <div className="values-grid">
          {/* 01 Passion for Mission */}
          <div className="value-card">
            <div className="value-num">01</div>
            <h3>Passion for Mission</h3>
            <p>
              We care deeply about what we&apos;re building and who we&apos;re
              building it for. Investor-first thinking. High energy, high
              ownership, low ego. We inspire through our commitment to
              excellence &mdash; and stay comfortable with ambiguity on the path
              there.
            </p>
          </div>

          {/* 02 Innovation through Psychological Safety */}
          <div className="value-card">
            <div className="value-num">02</div>
            <h3>Innovation through Psychological Safety</h3>
            <p>
              Question ideas, run experiments, challenge assumptions
              constructively. Think differently and speak up without fear of
              judgment. Great innovation comes from intellectual curiosity
              &mdash; and the safety to explore it. We simplify intelligently and
              adapt continuously.
            </p>
          </div>

          {/* 03 Integrity */}
          <div className="value-card">
            <div className="value-num">03</div>
            <h3>Integrity</h3>
            <p>
              Candor, transparency, and fairness &mdash; in every interaction. We
              own our mistakes openly and share information responsibly.
              Positive intent is assumed. Accountability comes with autonomy,
              and trust is built through consistent, principled behaviour.
            </p>
          </div>

          {/* 04 Ownership */}
          <div className="value-card">
            <div className="value-num">04</div>
            <h3>Ownership</h3>
            <p>
              Be the shark in your own tank. Personal ownership and a challenger
              mindset &mdash; no bystanders here. We care about details and
              nuance, learn from every mistake, and bias heavily toward action.
              We ship &mdash; and we ship with pride.
            </p>
          </div>

          {/* 05 Communication */}
          <div className="value-card">
            <div className="value-num">05</div>
            <h3>Communication</h3>
            <p>
              Clarity and precision &mdash; always. Choose the right mode for
              the right impact. Written and verbal excellence are non-negotiable.
              Be transparent in updates, acknowledge messages addressed to you,
              and listen actively &mdash; not just to respond, but to understand.
            </p>
          </div>

          {/* 06 Humility */}
          <div className="value-card">
            <div className="value-num">06</div>
            <h3>Humility</h3>
            <p>
              No-ego mindset &mdash; full stop. We pursue continuous
              improvement, remain open to feedback, and treat every colleague
              with professional respect. The best ideas win, regardless of who
              they come from. Staying grounded is how we stay great.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
