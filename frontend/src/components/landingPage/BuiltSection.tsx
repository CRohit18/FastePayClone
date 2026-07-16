import { FiArrowRight, FiBarChart2, FiShield, FiZap } from "react-icons/fi";

const BuiltSection = () => {
  const valueProps = [
    {
      title: "Smart Spend Control",
      desc: "Empower your employees with predefined limits and automated approval workflows tailored to your company policy.",
      icon: <FiShield size={26} />,
      color: "#6366F1", // Royal/Indigo Purple
      bgColor: "rgba(99, 102, 241, 0.08)",
    },
    {
      title: "Instant Payments",
      desc: "Execute completely secure, instant UPI or bank transfers. Keep business moving without cash flow bottlenecks in seconds.",
      icon: <FiZap size={26} />,
      color: "#10B981", // Emerald Green
      bgColor: "rgba(16, 185, 129, 0.08)",
    },
    {
      title: "Complete Transparency",
      desc: "Gain real-time visibility into every transaction. Automatically sync ledger data and export comprehensive financial reports.",
      icon: <FiBarChart2 size={26} />,
      color: "#A855F7", // Bright Orchid Purple
      bgColor: "rgba(168, 85, 247, 0.08)",
    },
  ];

  return (
    <>
      <section className="py-5 bg-light">
        <div className="container text-center">
          <h1
            className="mb-1 fw-bold"
            style={{
              fontSize: "3rem",
              color: "oklch(20.8% 0.042 265.755deg)",
            }}
          >
            Built for Modern Finance
          </h1>
          <p className="mb-5">
            Everything you need to scale your company's payment infrastructure
            without losing control.
          </p>
          <div className="row g-4">
            {valueProps.map((card, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                <div
                  className="value-prop-card shadow-sm"
                  style={
                    {
                      "--accent-color": card.color,
                      "--accent-bg": card.bgColor,
                    } as React.CSSProperties
                  }
                >
                  {/* Soft Background Icon Area */}
                  <div className="value-prop-icon-wrapper">{card.icon}</div>

                  {/* Benefit Card Title */}
                  <h3 className="fw-bold text-dark-blue h4 mb-3">
                    {card.title}
                  </h3>

                  {/* Copy Description */}
                  <p
                    className="text-secondary lh-relaxed mb-4"
                    style={{ fontSize: "0.975rem" }}
                  >
                    {card.desc}
                  </p>

                  {/* Action Link to trigger smooth hover indicator slide */}
                  <a
                    href="#"
                    className="learn-more-link"
                    onClick={(e) => e.preventDefault()}
                  >
                    Learn more <FiArrowRight className="transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default BuiltSection;
