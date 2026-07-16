import { CiPlay1 } from "react-icons/ci";
import { FiChevronRight } from "react-icons/fi";
import { nextHeroSlide, setHeroIndex } from "../../store/slices/uiSlice";
import { AnimatePresence, motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useEffect } from "react";
import { FaShieldAlt } from "react-icons/fa";
import { IoFlash } from "react-icons/io5";

const Hero = () => {
  const dispatch = useAppDispatch();
  const heroIndex = useAppSelector((state) => state.ui.heroCarouselIndex);

  const verticalSlideVariants = {
    initial: {
      opacity: 0,
      y: 40, // Enters from below
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 1, 0.5, 1] as [number, number, number, number], // Custom smooth layout ease curve
      },
    },
    exit: {
      opacity: 0,
      y: -40, // Exits upward
      transition: {
        duration: 0.4,
        ease: [0.25, 1, 0.5, 1] as [number, number, number, number],
      },
    },
  };

  const slidesContent = [
    {
      title: (
        <>
          Smarter Way to Manage <br />
          <span className="text-primary"> Business Payments</span>
        </>
      ),
      sub: "Give Your Team the Power to Manage Business Payments — With Built-in Controls and Transparency. FastoPay enables authorized employees to make verified payments on behalf of the company using secure digital workflows — eliminating cash advances, delays, and reconciliations.",
    },
    {
      title: (
        <>
          Corporate Business Payments <br />
          <span className="text-primary">Made Easy!</span>
        </>
      ),
      sub: "Make Company Payments Seamless — Without Tying Up Employee Salaries. FastoPay connects a secure mobile app to your corporate account, allowing authorized employees to make business spends under preset limits.",
    },
    {
      title: (
        <>
          Empower Employees <br />
          Settlements{" "}
          <span className="text-primary">Without Losing Control</span>
        </>
      ),
      sub: "Empower Employees to Spend for the Company — Without Giving Out Advances. Set limits, track every transaction, and eliminate the hassle of reimbursements.",
    },
    {
      title: (
        <>
          Say Goodbye to Employee Advances <br />
          <span className="text-primary">and Manual Reconciliations</span>
        </>
      ),
      sub: "Experience the future of corporate payments with FastoPay — simple, transparent, and fully controlled.",
    },
  ];

  // Auto-advance loop timer
  useEffect(() => {
    const timer = setInterval(() => {
      dispatch(nextHeroSlide());
    }, 5000); // 4.5 seconds rotation cycle
    return () => clearInterval(timer);
  }, [dispatch]);

  return (
    <>
      {/* --- HERO SECTION --- */}
      <section className="hero-section-wrapper py-5 py-lg-5 text-center">
        <div className="container relative z-3">
          <div className="d-inline-flex align-items-center bg-white shadow-sm border border-light-subtle rounded-pill px-4 py-2 mb-4">
            <span className="text-primary me-2 d-flex align-items-center">
              <svg
                width="16"
                height="16"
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
            <span className="text-primary fw-bold small tracking-wide">
              Smart Business Payment Solution
            </span>
          </div>

          {/* Headline Mask Window Loop */}
          <div className="hero-carousel-mask mb-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={heroIndex}
                variants={verticalSlideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="w-100 position-absolute"
              >
                <h1 className="display-4 fw-bold text-dark-blue m-0 tracking-tight lh-sm">
                  {slidesContent[heroIndex].title}
                </h1>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Subtext Paragraph Crossfade Loop */}
          <div
            className="mx-auto mb-4 position-relative d-flex align-items-center justify-content-center"
            style={{ maxWidth: "720px", minHeight: "75px" }}
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={heroIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="lead text-secondary m-0 px-2"
                style={{ fontSize: "1.025rem", lineHeight: "1.65" }}
              >
                {slidesContent[heroIndex].sub}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Pill Indicators Layout */}
          <div className="d-flex justify-content-center gap-2 mb-4 pb-2">
            {slidesContent.map((_, idx) => (
              <button
                key={idx}
                onClick={() => dispatch(setHeroIndex(idx))}
                className={`carousel-dot ${heroIndex === idx ? "active" : ""}`}
                aria-label={`Show layout slice index ${idx + 1}`}
              />
            ))}
          </div>
          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <button className="start-btn">
              Start Free Trial <FiChevronRight className="ms-1" />
            </button>
            <button className="schedule-demo-btn">
              <CiPlay1 />
              Schedule Demo
            </button>
          </div>
          <div className={"features"}>
            <div className={"featureItem"}>
              <FaShieldAlt className={`${"icon"} ${"success"}`} />
              <span>No credit card required</span>
            </div>

            <div className={"featureItem"}>
              <IoFlash className={`${"icon"} ${"warning"}`} />
              <span>Setup in minutes</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default Hero;
