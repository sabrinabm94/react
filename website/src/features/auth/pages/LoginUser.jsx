// LoginUser.js
import React from "react";
import { useNavigate } from "react-router-dom";
import Input from "@/shared/ui/forms/Input";
import Button from "@/shared/ui/Button/Button";
import RegisterOrLoginUser from "@/features/auth/components/RegisterOrLoginUser/RegisterOrLoginUser";
import "@/features/auth/pages/LoginUser.css";

const LoginUser = ({ onAuthChange }) => {
    const navigate = useNavigate();

    const handleAuthChange = (authenticated) => {
        onAuthChange?.(authenticated);
        if (authenticated) {
            navigate("/admin/company", { replace: true });
        }
    };

    return (
        <div id="page-login" className="container-fluid text-center bg-grey">
            <section className="section page-login">
                <h1 className="title">Login</h1>
                <RegisterOrLoginUser
                    action="login"
                    id="loginForm"
                    className="loginForm"
                    email="email"
                    password="password"
                    button="loginButton"
                    onAuthChange={handleAuthChange}
                >
                    <div className="row">
                        <div className="col-12 col-sm-12">
                            <Input
                                type="email"
                                className="input"
                                id="email"
                                name="email"
                                placeholder="Email"
                                required={true}
                                autoComplete="username"
                            />
                            <Input
                                type="password"
                                className="input"
                                id="password"
                                name="password"
                                placeholder="Password"
                                required={true}
                                minLength={6}
                                autoComplete="current-password"
                            />
                            <Button
                                type="submit"
                                className="btn-primary loginButton"
                                id="loginButton"
                                text="Login"
                            />
                        </div>
                    </div>
                </RegisterOrLoginUser>
            </section>
        </div>
    );
};
export default LoginUser;
