import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import "@/shared/layouts/Navigation.css";

//components
import Picture from "@/shared/ui/Picture/Picture";

//services
import FindAllByCollection from "@/shared/services/database/FindAllByCollection";

function Nav() {
    const [elements, setElements] = useState([]);

    const handleGetData = (data) => {
        if (data && data !== null && data !== undefined && data !== "") {
            setElements(data);
        }
    };

    useEffect(() => {
        FindAllByCollection("companyElements").then((elementArray) => {
            handleGetData(elementArray);
        });
    }, []);

    return (
        <nav
            className="navbar navbar-default navbar-fixed-top"
            id="nav"
            aria-label="Primary navigation"
        >
            <div className="container">
                <div className="navbar-header">
                    <button
                        type="button"
                        className="navbar-toggle collapsed"
                        data-toggle="collapse"
                        data-target="#myNavbar"
                        aria-label="Toggle navigation"
                        aria-controls="myNavbar"
                        aria-expanded="false"
                    >
                        <span className="icon-bar" aria-hidden="true"></span>
                        <span className="icon-bar" aria-hidden="true"></span>
                        <span className="icon-bar" aria-hidden="true"></span>
                    </button>

                    <Link className="navbar-brand" to="/">
                        <Picture
                            className="picture logo"
                            alt="Company logo"
                            url={elements.imageUrl}
                        />
                    </Link>
                </div>
                <div className="collapse navbar-collapse" id="myNavbar">
                    <ul className="nav navbar-nav navbar-right">
                        <li>
                            <NavLink to="/about/">ABOUT</NavLink>
                        </li>
                        <li>
                            <NavLink to="/services/">SERVICES</NavLink>
                        </li>
                        <li>
                            <NavLink to="/portfolio/">PORTFOLIO</NavLink>
                        </li>
                        <li>
                            <NavLink to="/costumers/">CUSTOMERS</NavLink>
                        </li>
                        <li>
                            <NavLink to="/pricing/">PRICING</NavLink>
                        </li>
                        <li>
                            <NavLink to="/contact/">CONTACT</NavLink>
                        </li>
                        <li>
                            <NavLink to="/login/">LOGIN</NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Nav;
