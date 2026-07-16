import { FiCheck, FiMonitor, FiSmartphone } from "react-icons/fi";
import { setActiveTab } from "../../store/slices/uiSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const DemoSection = () => {
  const dispatch = useAppDispatch();
  const activeTab = useAppSelector((state) => state.ui.activeFeatureTab);
  const [activeDashboardTab, setActiveDashboardTab] = useState<number>(0);

  const mobileFeatures = [
    {
      title: "Smart Login",
      desc: "Secure biometrics and role-based access",
      color: "#E0F2FE",
      iconColor: "#0284C7",
    },
    {
      title: "Instant Pay",
      desc: "Scan and pay anywhere via UPI integration",
      color: "#DCFCE7",
      iconColor: "#15803D",
    },
    {
      title: "Live Tracking",
      desc: "Instant notifications for every spend",
      color: "#F3E8FF",
      iconColor: "#7E22CE",
    },
    {
      title: "Limit Control",
      desc: "View your available corporate balance",
      color: "#FFEDD5",
      iconColor: "#C2410C",
    },
  ];

  // Updated array with paths to the unique dashboard screenshot state images
  const adminFeatures = [
    {
      title: "Global Insights",
      desc: "Complete visibility over company-wide spending",
      mainImg: "https://fastopay.in/images/admin-dashboard.png",
      thumbImg: "https://fastopay.in/images/admin-dashboard.png",
    },
    {
      title: "User Management",
      desc: "Assign roles and individual spending caps",
      mainImg: "https://fastopay.in/images/mbpay-users-tablet.png",
      thumbImg: "https://fastopay.in/images/mbpay-users-tablet.png",
    },
    {
      title: "Financial Audits",
      desc: "Download tax-ready reports in seconds",
      mainImg: "https://fastopay.in/images/mbpay-report-tablet.png",
      thumbImg: "https://fastopay.in/images/mbpay-report-tablet.png",
    },
    {
      title: "Live Ledger",
      desc: "Monitor every rupee in real-time",
      mainImg: "https://fastopay.in/images/transactions-tablet.png",
      thumbImg: "https://fastopay.in/images/transactions-tablet.png",
    },
  ];

  const sameImgUrl = "https://fastopay.in/images/image_1.png";

  return (
    <>
      {/* --- INTERACTIVE MOBILE & TABS SECTION --- */}
      <section
        id="demo-section"
        className="demo-section-wrapper py-5 bg-light position-relative overflow-hidden"
      >
        <div className="container text-center py-4 position-relative z-2">
          {/* Showcase Header Badge */}
          <div className="d-inline-flex align-items-center bg-white shadow-sm border border-light-subtle rounded-pill px-4 py-2 mb-3">
            <span className="text-primary me-2 d-flex align-items-center">
              <svg
                width="14"
                height="14"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </span>
            <span className="text-primary fw-bold small">Product Showcase</span>
          </div>

          {/* Global Heading */}
          <h2 className="display-4 fw-bold text-dark-blue mb-3">
            Powerful Tools for <span className="text-primary">Agile Teams</span>
          </h2>
          <p
            className="text-secondary mx-auto mb-5"
            style={{ maxWidth: "600px", fontSize: "1.025rem" }}
          >
            Explore our ecosystem designed to simplify corporate spending for
            both employees and finance managers.
          </p>

          {/* Tab Selection Controller */}
          <div className="mb-5 text-center">
            <div className="interactive-toggle-pill">
              <button
                className={activeTab === "mobile" ? "active" : ""}
                onClick={() => dispatch(setActiveTab("mobile"))}
              >
                <FiSmartphone /> Mobile Experience
              </button>
              <button
                className={activeTab === "admin" ? "active" : ""}
                onClick={() => dispatch(setActiveTab("admin"))}
              >
                <FiMonitor /> Admin Control
              </button>
            </div>
          </div>

          {/* Tab Panels */}
          <AnimatePresence mode="wait">
            {activeTab === "mobile" ? (
              <motion.div
                key="mobile-view"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4 }}
                className="row align-items-center mt-5 text-start g-5"
              >
                {/* Left Column: Benefits & Copy details */}
                <div className="col-lg-5">
                  <h3 className="h1 fw-bold text-dark-blue mb-3">
                    Seamless Mobile Experience
                  </h3>
                  <p
                    className="text-secondary mb-5 leading-relaxed"
                    style={{ fontSize: "1.05rem" }}
                  >
                    Our mobile app is engineered for speed. Employees can make
                    verified corporate payments in under 10 seconds without any
                    paperwork.
                  </p>

                  <div className="row g-3">
                    {mobileFeatures.map((feat, index) => (
                      <div className="col-sm-6" key={index}>
                        <div className="showcase-subcard h-100 active-card">
                          <div
                            className="check-icon-circle"
                            style={{
                              backgroundColor: feat.color,
                              color: feat.iconColor,
                            }}
                          >
                            <FiCheck size={16} strokeWidth={3} />
                          </div>
                          <div>
                            <h6 className="fw-bold text-dark-blue mb-1">
                              {feat.title}
                            </h6>
                            <p
                              className="text-secondary m-0 small"
                              style={{ fontSize: "0.825rem" }}
                            >
                              {feat.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: 4-Phone responsive staggered grid */}
                <div className="col-lg-7">
                  <div className="staggered-phone-grid">
                    <div className="phone-column">
                      <div className="phone-mockup-frame">
                        <img src={sameImgUrl} alt="Mobile App Step 1" />
                      </div>
                      <div className="phone-mockup-frame">
                        <img
                          src="https://fastopay.in/images/image_3.png"
                          alt="Mobile App Step 3"
                        />
                      </div>
                    </div>

                    <div className="phone-column offset-column">
                      <div className="phone-mockup-frame">
                        <img
                          src="https://fastopay.in/images/UPI.png"
                          alt="Mobile App Step 2"
                        />
                      </div>
                      <div className="phone-mockup-frame">
                        <img
                          src="https://fastopay.in/images/image_2.png"
                          alt="Mobile App Step 4"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="admin-view"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4 }}
                className="w-100 text-start mt-4"
              >
                {/* Header Section */}
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-5 gap-3">
                  <div style={{ maxWidth: "650px" }}>
                    <h3 className="h1 fw-bold text-dark-blue mb-2">
                      Command & Control Dashboard
                    </h3>
                    <p
                      className="text-secondary m-0 leading-relaxed"
                      style={{ fontSize: "1.025rem" }}
                    >
                      A power-focused interface for finance teams. Monitor
                      transaction flows, enforce compliance, and generate
                      complex reports with a single dashboard.
                    </p>
                  </div>

                  <div className="flex-shrink-0">
                    <span
                      className="badge bg-primary-subtle text-primary rounded-pill px-4 py-2.5 fw-semibold d-inline-flex align-items-center gap-2"
                      style={{ fontSize: "0.9rem" }}
                    >
                      <FiMonitor /> Desktop & Tablet Ready
                    </span>
                  </div>
                </div>

                {/* Main Workspace Row Grid */}
                <div className="row g-4 align-items-center">
                  {/* Left Column: Dashboard Showcase Frame */}
                  <div className="col-lg-7">
                    <div className="p-0 bg-transparent rounded-4 shadow-lg overflow-hidden border border-light-subtle">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={activeDashboardTab}
                          initial={{ opacity: 0, x: -15 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 15 }}
                          transition={{ duration: 0.25 }}
                          src={adminFeatures[activeDashboardTab].mainImg}
                          alt={adminFeatures[activeDashboardTab].title}
                          className="img-fluid w-100"
                          style={{
                            maxHeight: "460px",
                            objectFit: "cover",
                            display: "block",
                          }}
                        />
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Right Column: Menu List Selector with Active Accents */}
                  <div className="col-lg-5">
                    <div className="d-flex flex-column gap-3">
                      {adminFeatures.map((feat, index) => (
                        <div
                          key={index}
                          onClick={() => setActiveDashboardTab(index)}
                          className={`dashboard-menu-item position-relative ${
                            activeDashboardTab === index
                              ? "active-menu-item"
                              : ""
                          }`}
                        >
                          {/* Micro Thumbnail Panel with structural crop box */}
                          <div
                            className="dashboard-thumb-preview"
                            style={{ width: "80px", height: "52px" }}
                          >
                            <div className="w-100 h-100 overflow-hidden rounded bg-white border border-light-subtle">
                              <img
                                src={feat.thumbImg}
                                alt={`${feat.title} preview`}
                                className="w-100 h-100"
                                style={{
                                  objectFit: "cover",
                                  objectPosition: "center center",
                                }}
                              />
                            </div>
                          </div>

                          {/* Title text blocks */}
                          <div className="pe-4">
                            <h6
                              className={`fw-bold mb-1 transition-all ${
                                activeDashboardTab === index
                                  ? "text-primary"
                                  : "text-dark-blue"
                              }`}
                            >
                              {feat.title}
                            </h6>
                            <p
                              className="text-muted small m-0"
                              style={{
                                fontSize: "0.825rem",
                                lineHeight: "1.4",
                              }}
                            >
                              {feat.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
};

export default DemoSection;
