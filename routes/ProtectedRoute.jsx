import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const isLoggedIn =
    localStorage.getItem("login");

  return isLoggedIn
    ? children
    : <Navigate to="/" />;
};
export default ProtectedRoute;