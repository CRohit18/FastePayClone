import React, { lazy, Suspense, useEffect, useRef } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Header from "./components/landingPage/Header";
import Footer from "./components/landingPage/Footer";
import PrivateRoute from "./components/PrivateRoute";
import PublicRoute from "./components/PublicRoute";
import AuthRouteFallback from "./components/AuthRouteFallback";
import ToastHost from "./components/common/ToastHost";
import Loader from "./components/Loader";
import AdminLayout from "./components/AdminLayout";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { bootstrapAuth } from "./store/slices/authSlice";

// Lazy loaded page components
const Landing = lazy(() => import("./pages/Landing"));
const LoginPage = lazy(() => import("./pages/Login"));
const UserManagement = lazy(() => import("./pages/user/UserManagement"));
const ProductListPage = lazy(() => import("./pages/product/ProductListPage"));
const ProductDetailPage = lazy(
  () => import("./pages/product/ProductDetailPage"),
);

// Structural wrapper for the public landing page layout
const PublicLayout = () => (
  <div className="landing-page">
    <Header />
    <main>
      <Landing />
    </main>
    <Footer />
  </div>
);

const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const bootstrappedRef = useRef(false);
  const isInitializing = useAppSelector((state) => state.auth.isInitializing);

  useEffect(() => {
    if (bootstrappedRef.current) {
      return;
    }

    bootstrappedRef.current = true;
    void dispatch(bootstrapAuth());
  }, [dispatch]);

  if (isInitializing) {
    return <Loader />;
  }

  return (
    <Router>
      <ToastHost />
      {/* Suspense catches lazy loading delays globally and mounts the fallback loader */}
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path="/" element={<PublicLayout />} />
            <Route path="/login" element={<LoginPage />} />
          </Route>

          <Route element={<PrivateRoute />}>
            <Route path="/user" element={<AdminLayout />}>
              <Route index element={<UserManagement />} />
            </Route>
            <Route path="/products" element={<AdminLayout />}>
              <Route index element={<ProductListPage />} />
              <Route path=":id" element={<ProductDetailPage />} />
            </Route>
            <Route
              path="/dashboard"
              element={<Navigate to="/user" replace />}
            />
          </Route>
          <Route path="*" element={<AuthRouteFallback />} />
        </Routes>
      </Suspense>
    </Router>
  );
};

export default App;
