import React from "react";
import { FiCheck, FiArrowRight } from "react-icons/fi";

const Pricing: React.FC = () => {
  return (
    <>
      {/* --- PRICING SECTION --- */}
      <section
        id="pricing-section"
        className="pricing-section-wrapper py-5 bg-white"
      >
        <div className="container py-4">
          {/* Top Label Capsule */}
          <div className="text-center mb-4">
            <div className="pricing-badge-capsule">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                />
              </svg>
              Simple Pricing
            </div>
          </div>

          {/* Core Headers */}
          <div className="text-center mb-3">
            <h2
              className="display-5 fw-black text-dark-blue mb-2"
              style={{ fontWeight: 800 }}
            >
              The Right Plan for{" "}
              <span className="text-primary">Every Stage</span>
            </h2>
            <p
              className="text-secondary mx-auto"
              style={{ maxWidth: "540px", fontSize: "0.95rem" }}
            >
              Transparent solutions designed to scale with your organization. No
              hidden fees, just pure financial utility.
            </p>
          </div>

          {/* Pricing Grid Layout */}
          <div className="pricing-cards-container">
            {/* Standard Plan Card */}
            <div className="pricing-card-base">
              <div className="plan-name">Standard</div>
              <div className="plan-price">
                Free <span className="price-suffix">Forever</span>
              </div>
              <p className="plan-description">
                Perfect for small foundations and early-stage nonprofits.
              </p>

              <ul className="features-list">
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} /> Up to 5
                  employee accounts
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} />{" "}
                  Standard UPI & Bank transfers
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} /> Basic
                  approval workflows
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} /> Email
                  support
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} /> Monthly
                  transaction reports
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} /> Basic
                  API access
                </li>
              </ul>

              <button className="btn-action-tier">
                Start Free <FiArrowRight size={16} strokeWidth={2.5} />
              </button>
              <span className="sub-tier-label">One-Time Setup Applicable</span>
            </div>

            {/* Professional Plan Highlight Card */}
            <div className="pricing-card-base tier-highlight-popular">
              {/* Floating Badge Tag */}
              <div className="popular-floating-tag">Most Popular</div>

              <div className="plan-name">Professional</div>
              <div className="plan-price">
                Custom{" "}
                <span
                  className="price-suffix"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  Contact Sales
                </span>
              </div>
              <p className="plan-description">
                For growing organizations needing deep control and scale.
              </p>

              <ul className="features-list">
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} /> Up to
                  100 employee accounts
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} />{" "}
                  Advanced payment controls
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} />{" "}
                  Multi-level approval matrices
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} />{" "}
                  Priority 24/7 support
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} />{" "}
                  Real-time analytics engine
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} /> Full
                  API suite integration
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} /> Bulk
                  user management
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} /> Custom
                  spending rules
                </li>
              </ul>

              <button className="btn-action-tier">
                Contact Sales <FiArrowRight size={16} strokeWidth={2.5} />
              </button>
              <span className="sub-tier-label">Priority Onboarding</span>
            </div>

            {/* Enterprise Plan Card */}
            <div className="pricing-card-base">
              <div className="plan-name">Enterprise</div>
              <div className="plan-price">
                Custom <span className="price-suffix">Tailored to You</span>
              </div>
              <p className="plan-description">
                White-label solutions for large-scale enterprise ops.
              </p>

              <ul className="features-list">
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} />{" "}
                  Unlimited employee accounts
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} /> Custom
                  payment workflows
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} />{" "}
                  Dedicated account manager
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} />{" "}
                  On-premise deployment
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} /> SLA
                  guarantees
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} />{" "}
                  White-label mobile app
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} /> Custom
                  ERP integrations
                </li>
                <li>
                  <FiCheck className="check-icon-svg" strokeWidth={3} /> Staff
                  training modules
                </li>
              </ul>

              <button className="btn-action-tier">
                Talk to Experts <FiArrowRight size={16} strokeWidth={2.5} />
              </button>
              <span className="sub-tier-label">White-Glove Setup</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Pricing;
