import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Spiner from "../components/Spiner.jsx";
const RouteAdmin = ({ children }) => {
  const { user, initializing, loading } = useSelector((state) => state.auth);
  if (initializing || loading) {
    return <Spiner />;
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (!user.role || user.role.titre !== "ADMIN") {
    return <Navigate to="/unauthorized" replace />;
  }
  return children;
};
export default RouteAdmin;
