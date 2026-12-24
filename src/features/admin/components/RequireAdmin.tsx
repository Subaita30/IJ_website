
import { Navigate, Outlet } from "react-router-dom";
import { isAuthenticated } from "../../../services/auth.service";

export default function RequireAdmin() {
  if (!isAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
