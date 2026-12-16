import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { auth, signOut } from "../../../firebase-auth";

const Nav = () => {
    const navigate = useNavigate();
    const location = useLocation();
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
        <nav className="navbar navbar-expand-lg navbar-light bg-light" id="nav-admin">
            <div className="navbar-collapse" id="navbarNavDropdown">
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <span>Admin menu:</span>
                    </li>
                    <li className="nav-item active">
                        <Link to="/admin/company">
                            Company
                            <span className="sr-only">(current)</span>
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/admin/services">Services</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/admin/portfolio">Portfolio</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/admin/costumers">Costumers</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/admin/pricing">Pricing</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/admin/contact">Contact</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/admin/clientsContact">Clients Contact</Link>
                    </li>
                    <li className="nav-item loggout" id="loggout">
                        <Link to="/admin/login" onClick={handleLogout}>
                            Logout
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Nav;
