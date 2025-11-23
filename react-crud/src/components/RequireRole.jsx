import { Navigate } from "react-router-dom";
import { useAuth } from '../context/AuthContext'; // sesuaikan

export default function RequireRole({ allowed = [], children, fallback="/bukus" }) {
  const { user, loading } = useAuth();
  if (loading) return null;              // tampilkan spinner bila ada
  if (!user) return <Navigate to="/login" replace />;
  return allowed.includes(user.role) ? children : <Navigate to={fallback} replace />;
}