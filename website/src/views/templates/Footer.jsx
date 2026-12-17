import React from "react";
import Glyphicon from "../components/Glyphicon/Glyphicon";
import "./Footer.css";

const Footer = (props) => {
    return (
        <footer className="footer container-fluid text-center">
            <a href="#header" aria-label="Back to top">
                <Glyphicon name="chevron-up" />
            </a>
        </footer>
    );
};
export default Footer;
