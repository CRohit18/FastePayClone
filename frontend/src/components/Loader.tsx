import React from "react";

const Loader: React.FC = () => {
  return (
    <div className="global-suspense-loader d-flex flex-column align-items-center justify-content-center min-vh-100 bg-light">
      <div className="loader-content text-center">
        {/* Animated Custom Spinner Ring */}
        <div className="spinner-ring mb-3">
          <div className="spinner-inner"></div>
        </div>

        {/* Dynamic Typography Placeholder */}
        <h6 className="fw-semibold text-dark-blue mb-1">Loading FastoPay</h6>
        <p className="text-muted small m-0">
          Securing your session workspace...
        </p>
      </div>
    </div>
  );
};

export default Loader;
