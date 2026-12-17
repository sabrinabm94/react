import React, { lazy, Suspense } from "react";
import { useLocation } from "react-router-dom";
import Nav from "../templates/Nav";

const NavAdmin = lazy(() => import("../templates/admin/Nav"));

const Header = () => {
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

export default Header;