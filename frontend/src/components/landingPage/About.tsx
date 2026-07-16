import React from "react";
import {
  FiUsers,
  FiShield,
  FiHeart,
  FiCpu,
  FiCheck,
  FiCompass,
} from "react-icons/fi";

const About: React.FC = () => {
  return (
    <section
      id="about-section"
      className="about-section-wrapper py-5 container"
    >
      <div className="container py-4">
        {/* --- SECTION 1: HERO COPY AND METRICS GRID --- */}
        <div className="row align-items-center g-5 mb-5">
          {/* Left Hero Context */}
          <div className="col-lg-6">
            <div className="mb-3">
              <span className="badge-mission-capsule">
                <FiUsers size={13} /> Our Mission
              </span>
            </div>
            <h2 className="about-hero-title mb-4">
              Empowering Smart <br />
              <span className="text-primary">Business Payments</span>
            </h2>
            <p className="about-hero-desc m-0">
              We started with a simple belief: that managing corporate funds
              shouldn't be a bottleneck for growth. Today, we help hundreds of
              organizations bridge the gap between finance control and field
              execution.
            </p>
          </div>

          {/* Right Metrics Cards Block */}
          <div className="col-lg-6">
            <div className="stat-card-grid">
              <div className="stat-metric-card">
                <div className="stat-number">500+</div>
                <div className="stat-label">Enterprises</div>
                <p className="stat-subtext">Trust our platform</p>
              </div>

              <div className="stat-metric-card">
                <div className="stat-number">99.9%</div>
                <div className="stat-label">System Uptime</div>
                <p className="stat-subtext">Enterprise SLA</p>
              </div>

              <div className="stat-metric-card">
                <div className="stat-number">₹500K+</div>
                <div className="stat-label">Daily Transfers</div>
                <p className="stat-subtext">Volume processed</p>
              </div>

              <div className="stat-metric-card">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Expert Support</div>
                <p className="stat-subtext">Dedicated response</p>
              </div>
            </div>
          </div>
        </div>

        {/* --- SECTION 2: QUOTE DECORATIVE BOX --- */}
        <div className="mission-quote-banner">
          <div className="quote-icon-container">
            <FiCompass size={32} />
          </div>
          <div className="quote-content">
            <h4 className="quote-header">
              Simplifying Operations, Ensuring Compliance.
            </h4>
            <p className="quote-para">
              "To simplify business payment processes managed by employees for
              corporate and social organizations while ensuring total ease of
              operations and strict compliance with regulatory frameworks."
            </p>
          </div>
        </div>

        {/* --- SECTION 3: CORE VALUES SECTION --- */}
        <div className="text-center mb-5">
          <h3
            className="fw-extrabold text-dark-blue display-6 mb-2"
            style={{ fontWeight: 800 }}
          >
            Our Core Values
          </h3>
          <p className="text-muted small">
            The pillars that define everything we build.
          </p>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-md-3 col-sm-6">
            <div className="pillar-card">
              <div className="pillar-icon-box bg-blue-subtle">
                <FiShield size={20} />
              </div>
              <h5 className="pillar-title">Compliance First</h5>
              <p className="pillar-desc">
                Built with bank-grade security and FCRA regulations at the core.
              </p>
            </div>
          </div>

          <div className="col-md-3 col-sm-6">
            <div className="pillar-card">
              <div className="pillar-icon-box bg-green-subtle">
                <FiUsers size={20} />
              </div>
              <h5 className="pillar-title">User Centric</h5>
              <p className="pillar-desc">
                Interfaces designed for both veteran finance teams and local
                field staff.
              </p>
            </div>
          </div>

          <div className="col-md-3 col-sm-6">
            <div className="pillar-card">
              <div className="pillar-icon-box bg-purple-subtle">
                <FiCpu size={20} />
              </div>
              <h5 className="pillar-title">Speed & Scale</h5>
              <p className="pillar-desc">
                Execute thousands of disbursements simultaneously with zero lag.
              </p>
            </div>
          </div>

          <div className="col-md-3 col-sm-6">
            <div className="pillar-card">
              <div className="pillar-icon-box bg-orange-subtle">
                <FiCompass size={20} />
              </div>
              <h5 className="pillar-title">Premium Quality</h5>
              <p className="pillar-desc">
                Rigorous ISO-certified testing cycles ensure total platform
                reliability.
              </p>
            </div>
          </div>
        </div>

        {/* --- SECTION 4: WHY CHOOSE US GRID WORKSPACE --- */}
        <div className="why-fastopay-grid">
          <div className="row g-5 align-items-center">
            {/* Left Column Content */}
            <div className="col-lg-6 pe-lg-5">
              <div className="why-heart-badge">
                <FiHeart size={18} fill="currentColor" />
              </div>
              <h3 className="why-main-heading mb-4">
                Why Modern Organizations Choose FastoPay
              </h3>
              <p
                className="text-secondary mb-4"
                style={{ fontSize: "0.95rem" }}
              >
                We've built more than a payment tool. We've built a trust-layer
                for decentralized business spends.
              </p>

              <ul className="why-checkmark-list">
                <li>
                  <FiCheck
                    className="checkmark-circle"
                    size={18}
                    strokeWidth={2.5}
                  />{" "}
                  Trusted by hundreds for effortless, compliant payments
                </li>
                <li>
                  <FiCheck
                    className="checkmark-circle"
                    size={18}
                    strokeWidth={2.5}
                  />{" "}
                  Unified platform for all decentralized business spends
                </li>
                <li>
                  <FiCheck
                    className="checkmark-circle"
                    size={18}
                    strokeWidth={2.5}
                  />{" "}
                  No manual reimbursements needed – ever
                </li>
                <li>
                  <FiCheck
                    className="checkmark-circle"
                    size={18}
                    strokeWidth={2.5}
                  />{" "}
                  Affordable plans tailored to your organization's scale
                </li>
              </ul>
            </div>

            {/* Right Column Content - Technical Excellence Panel */}
            <div className="col-lg-6">
              <div className="tech-excellence-card">
                <h4 className="tech-title">Technical Excellence</h4>

                <div className="tech-item-row">
                  <span className="tech-dot-indicator" />
                  <div className="tech-item-content">
                    <h6>Enterprise-Grade Security</h6>
                    <p>Bank-level encryption at rest and in transit.</p>
                  </div>
                </div>

                <div className="tech-item-row">
                  <span className="tech-dot-indicator" />
                  <div className="tech-item-content">
                    <h6>Cloud-Native Scale</h6>
                    <p>Built on infrastructure designed for 99.9% uptime.</p>
                  </div>
                </div>

                <div className="tech-item-row">
                  <span className="tech-dot-indicator" />
                  <div className="tech-item-content">
                    <h6>Open Integration Ecosystem</h6>
                    <p>APIs ready for ERP, HRMS, and Accounting tools.</p>
                  </div>
                </div>

                <div className="tech-item-row">
                  <span className="tech-dot-indicator" />
                  <div className="tech-item-content">
                    <h6>Agile Development Cycle</h6>
                    <p>Weekly product updates driven by user feedback.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
