const StepControl = () => {
  const steps = [
    {
      step: "01",
      title: "Setup & Configure",
      desc: "Connect your bank account securely. Assign roles, strict limits, and automated approval flows tailored to your organization.",
    },
    {
      step: "02",
      title: "Authorize Employees",
      desc: "Add employees to the platform. Instantly define precise permissions and limits on who can spend company funds.",
    },
    {
      step: "03",
      title: "Make Payments",
      desc: "Staff can make payments instantly via virtual cards or secure transfers. All processed amounts route directly within pre-set thresholds.",
    },
    {
      step: "04",
      title: "Track & Approve",
      desc: "Monitor spent amounts in real-time. Approve expense requests on the fly with a single click, completely synced with audit systems.",
    },
  ];

  return (
    <>
      {/* --- DARK STEP SECTION: 4 STEPS TO CONTROL --- */}
      <section className="steps-section-wrapper py-5 text-white container">
        <div className="container py-5">
          <div className="row">
            {/* Left Static Column Info */}
            <div className="col-lg-5 mb-5 mb-lg-0 text-start">
              <span className="text-primary fw-bold text-uppercase tracking-wider small">
                EASY INTEGRATION
              </span>
              <h2 className="display-5 fw-black text-white mt-2 mb-4">
                Four Steps to <br />
                <span className="text-primary">Total Control</span>
              </h2>
              <p className="steps-intro-text">
                Control how your company's expense management flows seamlessly.
                Connect FastePay to track and direct authorization parameters
                across your financial structures.
              </p>
            </div>

            {/* Right Interactive Timeline Column */}
            <div className="col-lg-7">
              <div className="timeline-track">
                {steps.map((item, index) => (
                  <div key={index} className="timeline-item">
                    {/* Circle Node Indicator Area with Dynamic Inner Dot */}
                    <div className="timeline-point-container">
                      <div className="timeline-outer-ring">
                        <div className="timeline-inner-dot"></div>
                      </div>
                    </div>

                    {/* Step Card Body */}
                    <div className="timeline-card">
                      <span className="step-num">Step {item.step}</span>
                      <h4 className="step-title">{item.title}</h4>
                      <p className="step-desc">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StepControl;
