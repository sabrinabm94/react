import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

// Páginas
import About from "./About";
import Services from "./Services";
import Portfolio from "./Portfolio";
import Costumers from "./Costumers";
import Pricing from "./Pricing";
import Contact from "./Contact";
import NotFound from "./NotFound";

import PageHeader from "../templates/PageHeader";

const AdminRoute = lazy(() => import("./admin/AdminRoute"));
const LoginUser = lazy(() => import("./auth/LoginUser"));

const Pages = ({ onAuthChange }) => {
    const location = useLocation();

    return (
        <div className="pages">
            {!location.pathname.startsWith("/admin") && <PageHeader />}
            <Routes>
                <Route path="/" element={<About />} />
                <Route path="/login" element={
                    <Suspense fallback={null}>
                        <LoginUser onAuthChange={onAuthChange} />
                    </Suspense>
                } />
                <Route path="/admin/login" element={<Navigate to="/login" />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/costumers" element={<Costumers />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/admin/*" element={
                    <Suspense fallback={null}><AdminRoute /></Suspense>
                } />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </div>
    );
};

export default Pages;
