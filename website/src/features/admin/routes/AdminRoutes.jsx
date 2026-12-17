import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import "./AdminRoutes.css";

const Company = lazy(() => import("@/features/admin/pages/Company"));
const About = lazy(() => import("@/features/admin/pages/About"));
const Services = lazy(() => import("@/features/admin/pages/Services"));
const Portfolio = lazy(() => import("@/features/admin/pages/Portfolio"));
const Customers = lazy(() => import("@/features/admin/pages/Customers"));
const Pricing = lazy(() => import("@/features/admin/pages/Pricing"));
const Contact = lazy(() => import("@/features/admin/pages/Contact"));
const ClientsContact = lazy(() => import("@/features/admin/pages/ClientsContact"));

const loadPage = (Page) => (
    <Suspense fallback={null}>
        <Page />
    </Suspense>
);

const AdminRoutes = () => {
    return (
        <div className="admin" id="admin">
            <Routes>
                <Route path="company" element={loadPage(Company)} />
                <Route path="about" element={loadPage(About)} />
                <Route path="services" element={loadPage(Services)} />
                <Route path="portfolio" element={loadPage(Portfolio)} />
                <Route path="costumers" element={loadPage(Customers)} />
                <Route path="pricing" element={loadPage(Pricing)} />
                <Route path="contact" element={loadPage(Contact)} />
                <Route path="clientsContact" element={loadPage(ClientsContact)} />
            </Routes>
        </div>
    );
};

export default AdminRoutes;
