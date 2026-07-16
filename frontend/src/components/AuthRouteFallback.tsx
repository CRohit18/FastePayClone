import { Navigate } from "react-router-dom";
import { useAppSelector } from "../store/hooks";

const AuthRouteFallback = () => {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  return <Navigate to={isAuthenticated ? "/user" : "/"} replace />;
};

export default AuthRouteFallback;
