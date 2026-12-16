import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

const Company = lazy(() => import("./Company"));
const About = lazy(() => import("./About"));
const Services = lazy(() => import("./Services"));
const Portfolio = lazy(() => import("./Portfolio"));
const Costumers = lazy(() => import("./Costumers"));
const Pricing = lazy(() => import("./Pricing"));
const Contact = lazy(() => import("./Contact"));
const ClientsContact = lazy(() => import("./ClientsContact"));

const loadPage = (Page) => (
    <Suspense fallback={null}>
        <Page />
    </Suspense>
);

const Admin = () => {
    return (
        <div className="admin" id="admin">
            <h1 className="title">Admin area</h1>
            <Routes>
                <Route path="company" element={loadPage(Company)} />
                <Route path="about" element={loadPage(About)} />
                <Route path="services" element={loadPage(Services)} />
                <Route path="portfolio" element={loadPage(Portfolio)} />
                <Route path="costumers" element={loadPage(Costumers)} />
                <Route path="pricing" element={loadPage(Pricing)} />
                <Route path="contact" element={loadPage(Contact)} />
                <Route path="clientsContact" element={loadPage(ClientsContact)} />
            </Routes>
        </div>
    );
};

export default Admin;
