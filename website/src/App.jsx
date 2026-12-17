// App.js
import React from "react";
import { BrowserRouter as Router, useLocation } from "react-router-dom";

import Header from "./views/templates/Header";
import Footer from "./views/templates/Footer";
import Pages from "./views/pages/Pages";

const AppLayout = () => {
    const location = useLocation();
    const isAdminRoute =
        location.pathname === "/admin" || location.pathname.startsWith("/admin/");

    return (
        <div
            className={`app${isAdminRoute ? " app-admin" : ""}`}
            data-testid="app-component"
        >
            <Header />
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
