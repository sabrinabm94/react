import React from "react";
import Glyphicon from "@/shared/ui/Glyphicon/Glyphicon";
import "@/app/layouts/AppFooter.css";

const AppFooter = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="app-footer">
            <a href="#header" aria-label="Back to top">
                <Glyphicon name="chevron-up" />
            </a>
            <small className="app-footer__copyright">
                Developed by{" "}
                <a
                    className="app-footer__link"
                    href="https://linkedin.com/in/sabrinabm94"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Sabrinabm94
                </a>{" "}
                © {currentYear} - All Rights Reserved
            </small>
        </footer>
    );
};

export default AppFooter;
