import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";
import { clearAuthError, login } from "../store/slices/authSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loginStatus, error } = useAppSelector((state) => state.auth);

  // 1. Define the Yup Validation Schema
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  // 2. Initialize Formik hook
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        await dispatch(login(values)).unwrap();
        navigate("/user", { replace: true });
      } catch (error) {
        console.error("Login failed:", error);
      }
    },
  });

  return (
    <div className="login-page-wrapper d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="container login-container my-5">
        <div className="row g-0 auth-card shadow-lg bg-white overflow-hidden rounded-4">
          {/* Left Column: Interactive Form */}
          <div className="col-lg-6 p-4 p-md-5 d-flex flex-column justify-content-between">
            {/* Header / Brand */}
            <div className="brand-header mb-4">
              <a
                href="#top"
                className="d-flex align-items-center gap-2 text-decoration-none"
              >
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
              </a>
            </div>

            {/* Form Box */}
            <div className="form-box my-auto">
              <h3 className="fw-bold text-dark-blue mb-1">Welcome back</h3>
              <p className="text-secondary small mb-4">
                Enter your credentials to access your administrative dashboard
              </p>

              {error ? (
                <div className="alert alert-danger py-2 small" role="alert">
                  {error}
                </div>
              ) : null}

              <form onSubmit={formik.handleSubmit}>
                {/* Email Input */}
                <div className="mb-3">
                  <label className="form-label text-dark-blue small fw-semibold">
                    Work Email
                  </label>
                  <div className="input-group-custom">
                    <span className="input-icon">
                      <FiMail size={18} />
                    </span>
                    <input
                      type="email"
                      className={`form-control ${formik.touched.email && formik.errors.email ? "is-invalid" : ""}`}
                      placeholder="name@company.com"
                      {...formik.getFieldProps("email")}
                      onChange={(event) => {
                        if (error) {
                          dispatch(clearAuthError());
                        }
                        formik.handleChange(event);
                      }}
                    />
                  </div>
                  {formik.touched.email && formik.errors.email ? (
                    <div className="error-message">{formik.errors.email}</div>
                  ) : null}
                </div>

                {/* Password Input */}
                <div className="mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <label className="form-label text-dark-blue small fw-semibold m-0">
                      Password
                    </label>
                  </div>
                  <div className="input-group-custom">
                    <span className="input-icon">
                      <FiLock size={18} />
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      className={`form-control pe-5 ${formik.touched.password && formik.errors.password ? "is-invalid" : ""}`}
                      placeholder="••••••••"
                      {...formik.getFieldProps("password")}
                      onChange={(event) => {
                        if (error) {
                          dispatch(clearAuthError());
                        }
                        formik.handleChange(event);
                      }}
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <FiEyeOff size={18} />
                      ) : (
                        <FiEye size={18} />
                      )}
                    </button>
                  </div>
                  {formik.touched.password && formik.errors.password ? (
                    <div className="error-message">
                      {formik.errors.password}
                    </div>
                  ) : null}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loginStatus === "loading"}
                  className="btn btn-primary w-100 rounded-3 py-2.5 fw-semibold d-flex align-items-center justify-content-center gap-2"
                >
                  {loginStatus === "loading" ? (
                    "Signing In..."
                  ) : (
                    <>
                      Sign In <FiArrowRight />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Accent Side Block */}
          <div className="col-lg-6 d-none d-lg-flex flex-column justify-content-between p-5 accent-side-block text-white position-relative">
            <div className="accent-bg-glow"></div>

            <div className="z-1">
              <span className="badge bg-white-subtle text-white rounded-pill px-3 py-2 fw-semibold d-inline-flex align-items-center gap-1">
                ⚡ Enterprise Security Guaranteed
              </span>
            </div>

            <div className="z-1 my-auto pr-md-4">
              <h2 className="display-6 fw-bold mb-3">
                Smarter Way to Manage Business Payments
              </h2>
              <p className="opacity-75 leading-relaxed">
                Give your team the freedom to spend corporate funds while
                maintaining 100% real-time transparency and sub-second control
                matrices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
