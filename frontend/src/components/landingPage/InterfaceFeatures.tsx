import React from "react";
import { FiSmartphone, FiMonitor, FiBarChart2, FiUsers } from "react-icons/fi";

const InterfaceFeatures: React.FC = () => {
  const features = [
    {
      icon: <FiSmartphone size={22} />,
      bgClass: "bg-blue",
      title: "Intuitive Mobile UI",
      desc: "Designed for rapid, zero-error payments on the go.",
    },
    {
      icon: <FiMonitor size={22} />,
      bgClass: "bg-green",
      title: "Powerful Dashboard",
      desc: "Deep analytics and mission-critical controls in one view.",
    },
    {
      icon: <FiBarChart2 size={22} />,
      bgClass: "bg-purple",
      title: "Real-time Tracking",
      desc: "Every transaction tracked with sub-second precision.",
    },
    {
      icon: <FiUsers size={22} />,
      bgClass: "bg-orange",
      title: "Role-based Access",
      desc: "Customized views and permissions for every team level.",
    },
  ];

  return (
    <section className="py-5 bg-transparent">
      <div className="container">
        <div className="interface-features-container">
          <h3 className="section-title">Key Interface Features</h3>

          <div className="features-grid">
            {features.map((feat, idx) => (
              <div className="feature-item-card" key={idx}>
                {/* Colored Squircle Box wrapper */}
                <div className={`feature-icon-wrapper ${feat.bgClass}`}>
                  {feat.icon}
                </div>

                <h5 className="feature-title">{feat.title}</h5>

                <p className="feature-desc">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InterfaceFeatures;
