import {
  FiBriefcase,
  FiCheck,
  FiShield,
  FiSliders,
  FiSmartphone,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";

const PowerfulFeature = () => {
  const features = [
    {
      title: "Corporate Accounts",
      icon: <FiBriefcase size={22} />,
      color: "#0D6EFD", // Vivid Blue
      bgColor: "rgba(13, 110, 253, 0.08)",
      bullets: [
        "Connect company bank securely",
        "Define employee payment limits",
        "Instant payments without advances",
      ],
    },
    {
      title: "Smart Controls",
      icon: <FiSliders size={22} />,
      color: "#6366F1", // Indigo
      bgColor: "rgba(99, 102, 241, 0.08)",
      bullets: [
        "Pre & post-approval workflows",
        "Auto salary recovery controls",
        "Custom departmental policies",
      ],
    },
    {
      title: "Employee Mobile App",
      icon: <FiSmartphone size={22} />,
      color: "#D946EF", // Fuchsia
      bgColor: "rgba(217, 70, 239, 0.08)",
      bullets: [
        "Pay vendors or request money",
        "Instant receipt uploading & OCR",
        "Supports UPI and Card payments",
      ],
    },
    {
      title: "Approval Workflows",
      icon: <FiUsers size={22} />,
      color: "#EC4899", // Pink
      bgColor: "rgba(236, 72, 153, 0.08)",
      bullets: [
        "Multi-stage manager sign-off",
        "Real-time push notifications",
        "Automated recurring allowances",
      ],
    },
    {
      title: "Detailed Reporting",
      icon: <FiTrendingUp size={22} />,
      color: "#10B981", // Emerald Green
      bgColor: "rgba(16, 185, 129, 0.08)",
      bullets: [
        "Automatic expense categorization",
        "Export tax-ready reports",
        "Custom accounting tool exports",
      ],
    },
    {
      title: "Complete Security",
      icon: <FiShield size={22} />,
      color: "#14B8A6", // Teal
      bgColor: "rgba(20, 184, 166, 0.08)",
      bullets: [
        "SAML SSO user integrations",
        "256-bit bank grade encryption",
        "Dynamic virtual-only card systems",
      ],
    },
  ];
  return (
    <>
      <section id="features-section" className="features-section-wrapper py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">
              Powerful Features for{" "}
              <span className="text-primary">Modern Enterprises</span>
            </h2>
            <p className="text-muted">
              Everything you need to simplify company payments, automate complex
              approvals, and ensure financial accountability across your
              organization.
            </p>
          </div>
          <div className="row g-4">
            {features.map((item, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                {/* Dynamically bind colors as custom properties onto individual card scopes */}
                <div
                  className="feature-card h-100 shadow-sm d-flex flex-column"
                  style={
                    {
                      "--accent-color": item.color,
                      "--accent-bg": item.bgColor,
                    } as React.CSSProperties
                  }
                >
                  {/* Icon Wrapper gets colored automatically by inheriting var(--accent-bg) */}
                  <div className="icon-wrapper">{item.icon}</div>

                  <h4 className="fw-bold text-dark-blue mb-3">{item.title}</h4>

                  <ul className="list-unstyled d-flex flex-column gap-2 mb-0 mt-2">
                    {item.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="d-flex align-items-center gap-2 text-secondary small"
                        style={{ fontSize: "0.925rem" }}
                      >
                        {/* Dynamic inline check wrapper matches the soft card accents */}
                        <span className="check-wrapper d-inline-flex align-items-center justify-content-center rounded-circle p-1">
                          <FiCheck size={12} className="stroke-[3]" />
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PowerfulFeature;
