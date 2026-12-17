import React from "react";
import Glyphicon from "../components/Glyphicon/Glyphicon";

const Footer = () => {
    return (
        <footer id="footer" className="footer container-fluid">
            <a className="title" href="#header" aria-label="Back to top">
                <Glyphicon name="chevron-up" />
            </a>
        </footer>
    );
};
export default Footer;
