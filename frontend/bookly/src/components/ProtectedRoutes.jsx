// import { Navigate, Outlet } from "react-router-dom";
// import { useAuthContext } from "../hooks/useAuthContext";

// const ProtectedRoute = ({ allowedRoles }) => {
//   const { user, isLoading } = useAuthContext();

//   if (isLoading) return <div>Loading...</div>; // or spinner

//   if (!user) return <Navigate to="/login" replace />;

//   if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;

//   return children
// };

// export default ProtectedRoute;
