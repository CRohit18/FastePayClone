import React, { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { FiUsers, FiBox, FiMenu, FiX, FiLogOut, FiUser } from "react-icons/fi";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { logout } from "../store/slices/authSlice";

const AdminLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user, logoutStatus } = useAppSelector((state) => state.auth);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleLogout = async () => {
    await dispatch(logout());
    navigate("/", { replace: true });
  };

  return (
    <div className="admin-layout-wrapper">
      {/* 1. SIDEBAR NAVIGATION */}
      <aside className={`admin-sidebar ${isSidebarOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-header d-flex align-items-center justify-content-between">
          <a
            href="/user"
            className="d-flex align-items-center gap-2 text-decoration-none"
          >
            <img
              src="https://fastopay.in/images/Transparent-Fastopay-Logo.png"
              alt="Icon"
              className="logo-icon"
            />
            <img
              src="https://fastopay.in/images/Transparent-Fastopay-Name.png"
              alt="FastoPay"
              className="logo-name"
            />
          </a>
          {/* Close button inside mobile slide-out drawer view */}
          <button
            className="btn mobile-close-btn d-lg-none"
            onClick={toggleSidebar}
          >
            <FiX size={20} />
          </button>
        </div>

        <nav className="sidebar-menu flex-grow-1">
          <NavLink
            to="/user"
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
            onClick={() => setIsSidebarOpen(false)}
          >
            <FiUsers className="menu-icon" />
            <span>Users</span>
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
            onClick={() => setIsSidebarOpen(false)}
          >
            <FiBox className="menu-icon" />
            <span>Products</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="btn logout-btn w-100 d-flex align-items-center gap-2"
            onClick={handleLogout}
            disabled={logoutStatus === "loading"}
          >
            <FiLogOut />{" "}
            <span>
              {logoutStatus === "loading" ? "Signing Out..." : "Sign Out"}
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar overlay backdrop shield click area */}
      {isSidebarOpen && (
        <div
          className="sidebar-overlay d-lg-none"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* 2. RIGHT COMPONENT MASS BODY PANELS */}
      <div className="admin-main-container">
        {/* GLOBAL ADMIN HEADER BAR */}
        <header className="admin-header d-flex align-items-center justify-content-between px-4">
          <div className="d-flex align-items-center gap-3">
            <button
              className="btn toggle-sidebar-btn d-lg-none p-0 border-0"
              onClick={toggleSidebar}
            >
              <FiMenu size={24} />
            </button>
            <h5 className="m-0 fw-semibold page-title text-dark-blue">
              Workspace Control
            </h5>
          </div>

          <div className="header-actions d-flex align-items-center gap-3">
            <span className="text-secondary small d-none d-sm-inline fw-medium">
              {user?.fullName ?? "Admin Operator"}
            </span>
            <div className="avatar-circle bg-primary-blue text-white rounded-circle d-flex align-items-center justify-content-center">
              <FiUser />
            </div>
          </div>
        </header>

        {/* COMPONENT OUTLET DYNAMIC CHILDS PORT */}
        <main className="admin-content-outlet p-4">
          <Outlet />
        </main>

        {/* WORKSPACE AREA FOOTER BOUNDARY */}
        <footer className="admin-footer px-4 py-3 border-top mt-auto bg-white text-center text-sm-start d-flex justify-content-between flex-wrap gap-2">
          <span className="text-muted small">
            © 2026 FastoPay Systems. All rights reserved.
          </span>
          <span className="text-muted small">
            System Security Level: Enterprise Tier
          </span>
        </footer>
      </div>
    </div>
  );
};

export default AdminLayout;
