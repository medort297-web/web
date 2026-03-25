import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";

export default function GuestRoute() {
  const session = useAppSelector((state) => state.auth.session);

  if (session) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
