import React from "react";
import { BrowserRouter as Router, useLocation } from "react-router-dom";

import AppHeader from "@/app/layouts/AppHeader";
import Footer from "@/shared/layouts/Footer";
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
            <Footer />
        </div>
    );
};

const App = () => (
    <Router>
        <AppLayout />
    </Router>
);

export default App;
