import { Navigate, Outlet } from "react-router-dom";
import Loader from "./Loader";
import { useAppSelector } from "../store/hooks";

const PrivateRoute = () => {
  const { isAuthenticated, isInitializing } = useAppSelector(
    (state) => state.auth,
  );

  if (isInitializing) {
    return <Loader />;
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
