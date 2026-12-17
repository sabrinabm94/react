import React from "react";
import AuthProtector from "@/features/auth/guards/AuthProtector";
import AdminRoutes from "@/features/admin/routes/AdminRoutes";

const AdminRoute = () => (
    <AuthProtector>
        <AdminRoutes />
    </AuthProtector>
);

export default AdminRoute;
