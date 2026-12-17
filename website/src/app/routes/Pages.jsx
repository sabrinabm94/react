import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

// Páginas
import About from "@/features/about/pages/About";
import Services from "@/features/services/pages/Services";
import Portfolio from "@/features/portfolio/pages/Portfolio";
import Customers from "@/features/customers/pages/Customers";
import Pricing from "@/features/pricing/pages/Pricing";
import Contact from "@/features/contact/pages/Contact";
import NotFound from "@/app/pages/NotFound";

import PageHeader from "@/shared/layouts/PageHeader";

const AdminRoute = lazy(() => import("@/features/admin/routes/AdminRoute"));
const LoginUser = lazy(() => import("@/features/auth/pages/LoginUser"));

const Pages = ({ onAuthChange }) => {
    const location = useLocation();

    return (
        <>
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
                <Route path="/costumers" element={<Customers />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/admin/*" element={
                    <Suspense fallback={null}><AdminRoute /></Suspense>
                } />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
};

export default Pages;
