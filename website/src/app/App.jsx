import React from "react";
import { BrowserRouter as Router, useLocation } from "react-router-dom";

import AppHeader from "@/app/layouts/AppHeader";
import AppFooter from "@/app/layouts/AppFooter";
import Pages from "@/app/routes/Pages";

const AppLayout = () => {
    const location = useLocation();
    const isAdminRoute =
        location.pathname === "/admin" || location.pathname.startsWith("/admin/");

    return (
        <div
            className={`app${isAdminRoute ? " app-admin" : ""}`}
            data-testid="app-component"
        >
            <AppHeader />
            <main className="main">
                <Pages />
            </main>
            <AppFooter />
        </div>
    );
};

const App = () => (
    <Router>
        <AppLayout />
    </Router>
);

export default App;
