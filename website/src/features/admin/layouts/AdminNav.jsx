import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { auth, signOut } from "@/infrastructure/firebase/firebase-auth";
import "@/shared/layouts/Navigation.css";

const Nav = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        signOut(auth)
            .then(() => {
                alert("Saindo...");
                navigate("/login");
            })
            .catch((error) => {
                console.error("Erro ao sair: ", error);
            });
    };

    return (
        <nav
            className="navbar navbar-expand-lg navbar-light bg-light"
            id="nav-admin"
            aria-label="Admin navigation"
        >
            <div className="navbar-collapse" id="navbarNavDropdown">
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <span>Admin menu:</span>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/admin/company">Company</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/admin/services">Services</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/admin/portfolio">Portfolio</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/admin/costumers">Customers</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/admin/pricing">Pricing</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/admin/contact">Contact</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/admin/clientsContact">Clients Contact</NavLink>
                    </li>
                    <li className="nav-item logout-item">
                        <button
                            type="button"
                            className="logout-button fake-button"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Nav;
