import { Navigate, Outlet } from "react-router-dom";
import Loader from "./Loader";
import { useAppSelector } from "../store/hooks";

const PublicRoute = () => {
  const { isAuthenticated, isInitializing } = useAppSelector(
    (state) => state.auth,
  );

  if (isInitializing) {
    return <Loader />;
  }

  return isAuthenticated ? <Navigate to="/user" replace /> : <Outlet />;
};

export default PublicRoute;
