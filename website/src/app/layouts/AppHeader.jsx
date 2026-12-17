import React, { lazy, Suspense } from "react";
import { useLocation } from "react-router-dom";
import Nav from "@/shared/layouts/Nav";

const NavAdmin = lazy(() => import("@/features/admin/layouts/AdminNav"));

const AppHeader = () => {
    const location = useLocation();
    const isAdminRoute =
        location.pathname === "/admin" || location.pathname.startsWith("/admin/");

    return (
        <header id="header" className={`header ${isAdminRoute ? "header-admin" : ""}`}>
            {isAdminRoute ? (
                <Suspense fallback={null}><NavAdmin /></Suspense>
            ) : (
                <Nav />
            )}
        </header>
    );
};

export default AppHeader;