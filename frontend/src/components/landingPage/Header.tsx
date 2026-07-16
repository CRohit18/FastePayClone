import React, { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { toggleMobileMenu } from "../../store/slices/uiSlice";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { mobileMenuOpen } = useAppSelector((state) => state.ui);

  // Memoized scroll handler to prevent unnecessary re-renders
  const handleScroll = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
      e.preventDefault();

      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        // Seamlessly close the mobile menu drawer if it's open
        if (mobileMenuOpen) {
          dispatch(toggleMobileMenu());
        }

        // Configurable header height offset
        const headerOffset = 85;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    },
    [dispatch, mobileMenuOpen],
  );

  return (
    <header className="header-section navbar navbar-expand-lg navbar-light  border-bottom sticky-top py-3">
      <div className="container">
        <a
          className="navbar-brand d-flex align-items-center"
          href="#top"
          onClick={(e) => e.preventDefault()}
        >
          {/* Desktop View: Full Brand Mark (Logo Icon + Name Image Side-by-Side) */}
          <div className="d-none d-md-flex align-items-center gap-2 brand-logo-desktop">
            <img
              src="https://fastopay.in/images/Transparent-Fastopay-Logo.png"
              alt="FastoPay Logo"
              className="logo-icon"
            />
            <img
              src="https://fastopay.in/images/Transparent-Fastopay-Name.png"
              alt="FastoPay"
              className="logo-name"
            />
          </div>

          {/* Mobile View: Compact Standalone Icon Only */}
          <div className="d-flex d-md-none align-items-center brand-logo-mobile">
            <img
              src="https://fastopay.in/images/Transparent-Fastopay-Logo.png"
              alt="FastoPay Logo"
              className="logo-icon"
            />
          </div>
        </a>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarNav"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation"
          onClick={() => dispatch(toggleMobileMenu())}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Menu */}
        <div
          className={`collapse navbar-collapse ${mobileMenuOpen ? "show" : ""}`}
          id="navbarNav"
        >
          <ul className="navbar-nav mx-auto gap-2 gap-lg-4 mt-3 mt-lg-0">
            <li className="nav-item">
              <a
                className="nav-link cursor-pointer"
                href="#features-section"
                onClick={(e) => handleScroll(e, "features-section")}
              >
                Features
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link cursor-pointer"
                href="#demo-section"
                onClick={(e) => handleScroll(e, "demo-section")}
              >
                Demo
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link cursor-pointer"
                href="#about-section"
                onClick={(e) => handleScroll(e, "about-section")}
              >
                About
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link cursor-pointer"
                href="#pricing-section"
                onClick={(e) => handleScroll(e, "pricing-section")}
              >
                Pricing
              </a>
            </li>
          </ul>

          {/* Action Buttons */}
          <div className="d-flex gap-2 mt-3 mt-lg-0 navigation-btn">
            <button
              className="btn btn-link text-decoration-none text-dark fw-semibold"
              onClick={() => navigate("/login")}
            >
              Sign In
            </button>
            <button className="btn btn-primary rounded-pill px-4">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
