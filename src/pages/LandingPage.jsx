import React from "react";
import { Link } from "react-router-dom";
import mealsImage from "/src/assets/landing-page-photo.jpg";

function LandingPage() {
  return (
    <div className="page landing-page">
      {/* HERO */}
      <section className="hero hero-full">
        {/* LEFT COLUMN – TEXT STACK */}
        <div className="hero-text">
          <p className="hero-kicker">Built for overnight hospital staff</p>

          <h1 className="hero-title">
            Lunalunch: Meals that work the night shift
          </h1>

          <h2 className="hero-subtitle">
            A subscription meal-delivery service designed for night-shift teams.
          </h2>

          <p className="hero-body">
            Pre-schedule your meals, avoid closed cafeterias, and reclaim a real
            break in the middle of the night. LunaLunch batches warm meals to
            match staff break windows and hospital operations, with menus built
            around hospital dietary constraints and shift-based subscriptions
            (not 9–5 plans).
          </p>

          <div className="hero-actions">
            <Link to="/signin" className="primary-button">
              Sign-In
            </Link>
            <a href="#how-it-works" className="secondary-button">
              How It Works
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN – CONCEPT CARD */}
        <aside className="hero-card hero-card-image">
        <img src={mealsImage} alt="LunaLunch Sample Meals" className="hero-image" />
        </aside>

      </section>

      {/* SECTION 1 – HOW IT WORKS */}
      <section id="how-it-works" className="section landing-section">
        <p className="section-kicker">Service flow</p>
        <h2>How LunaLunch fits into an overnight shift</h2>

        <div className="section-grid">
          <article className="info-card">
            <h3>1 · Staff pick their window</h3>
            <p>
              Nurses and residents choose a recurring delivery window aligned
              with their usual break time (e.g., 1:30–2:00 AM).
            </p>
          </article>

          <article className="info-card">
            <h3>2 · Curated late-night menu</h3>
            <p>
              Balanced mains, grab-and-go snacks, and caffeine options designed
              to keep people alert — not groggy.
            </p>
          </article>

          <article className="info-card">
            <h3>3 · Batch delivery to each unit</h3>
            <p>
              Orders are batched per floor or department to minimize traffic and
              coordinate with hospital operations.
            </p>
          </article>
        </div>
      </section>

      {/* SECTION 2 – BENEFITS */}
      <section id="why-hospitals-care" className="section landing-section">
        <p className="section-kicker">Why hospitals care</p>
        <h2>Turn food access into an operational advantage</h2>

        <div className="section-grid">
          <article className="info-card">
            <h3>Improve staff experience</h3>
            <p>
              Reliable food access is one of the most consistent pain points on
              night shift. LunaLunch turns it into a retention lever.
            </p>
          </article>

          <article className="info-card">
            <h3>Predictable demand</h3>
            <p>
              Subscription-style ordering smooths demand and makes it easier to
              plan inventory and reduce waste.
            </p>
          </article>

          <article className="info-card">
            <h3>Operationally friendly</h3>
            <p>
              Delivery windows and drop-off locations are configured by admin
              staff in a simple dashboard.
            </p>
          </article>
        </div>
      </section>
      
{/* SECTION 3 – ABOUT US */}
<section id="about-us" className="section landing-section">
  <p className="section-kicker">About us</p>
  <h2>Why we built LunaLunch</h2>

  <div className="section-grid">
    <article className="info-card">
      <p>
        Night-shift healthcare workers keep the entire system standing, yet they’re the
        group with the least support. When everything is closed at 2 AM, staff are left
        with vending machines, cold leftovers, or nothing at all. The gap has been ignored
        for years — we’re building LunaLunch to fix it.
      </p>
    </article>

    <article className="info-card">
      <p>
        Our team comes directly from healthcare. We’ve lived the reality of back-to-back
        admissions, missed breaks, and the feeling of running on fumes halfway through the
        shift. We know exactly where the system fails night staff, and food access is one
        of the clearest pressure points.
      </p>
    </article>

    <article className="info-card">
      <p>
        LunaLunch is our way of creating change from within: warm, reliable meals prepared
        for the overnight schedule — not the 9–5 world. Built by healthcare workers, for
        healthcare workers, with one simple goal: make the night shift more humane.
      </p>
    </article>
  </div>
</section>

      {/* SECTION 4 – FINAL CTA */}
      <section className="section landing-section cta-section">
        <div className="cta-inner">
          <div>
            <p className="section-kicker">Next Step</p>
            <h2>See how LunaLunch could work at your hospital.</h2>
            <p className="cta-copy">
              Walk through the staff experience in this interactive prototype
              and explore a sample week of deliveries.
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/signin" className="primary-button">
              Try the demo flow
            </Link>
            <a href="#top" className="secondary-button">
              Back to top
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;