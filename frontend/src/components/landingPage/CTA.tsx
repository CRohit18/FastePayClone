import React from "react";
import { FiArrowRight, FiZap } from "react-icons/fi";

const CTA: React.FC = () => {
  return (
    <section className="cta-section-wrapper py-5 bg-white">
      <div className="container">
        <div className="cta-banner-wrapper">
          <div className="row align-items-center g-4">
            {/* Left Side: Content Block */}
            <div className="col-lg-8">
              {/* Lightning Bolt Icon Top Accent */}
              <div className="bolt-badge">
                <FiZap size={20} fill="currentColor" />
              </div>

              <h2 className="cta-title mb-3">
                Ready to Transform <br className="d-none d-sm-inline" />
                Your Payment Process?
              </h2>

              <p className="cta-desc m-0">
                Join 500+ enterprises optimizing their financial operations with
                sub-second efficiency.
              </p>
            </div>

            {/* Right Side: Action Column */}
            <div className="col-lg-4 d-flex justify-content-lg-end justify-content-center">
              <div className="cta-actions-stack">
                <button className="btn-cta-primary">
                  Start Free Trial <FiArrowRight size={16} strokeWidth={2.5} />
                </button>

                <button className="btn-cta-secondary">Schedule Demo</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
