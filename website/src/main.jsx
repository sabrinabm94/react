import React from "react";
import ReactDOM from "react-dom/client";
import "@/shared/styles/global.css";
import App from "@/app/App";
import reportWebVitals from "@/shared/analytics/reportWebVitals";
import ReportHandler from "@/shared/analytics/ReportHandler";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
reportWebVitals(ReportHandler);
