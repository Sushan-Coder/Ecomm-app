import { Navigate, Outlet } from "react-router-dom";
import React from "react";

const isAuthenticated = () => !!localStorage.getItem("access_token");

export default function PrivateRouter({ redirectTo = "/login" }) {
    return isAuthenticated() ? <Outlet /> : <Navigate to={redirectTo} replace />;
}
