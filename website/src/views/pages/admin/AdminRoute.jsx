import React from "react";
import AuthProtector from "../../../services/AuthProtector/AuthProtector";
import Admin from "./Admin";

const AdminRoute = () => (
    <AuthProtector>
        <Admin />
    </AuthProtector>
);

export default AdminRoute;
