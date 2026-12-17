import React, { useEffect, useState } from "react";
import { onAuthStateChanged, auth } from "@/infrastructure/firebase/firebase-auth";
import { Navigate, useLocation } from "react-router-dom";

const AuthProtector = (props) => {
    const location = useLocation();
    const [status, setStatus] = useState("checking");

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (!user) {
                setStatus("unauthorized");
                return;
            }

            const token = await user.getIdTokenResult(true);
            setStatus(token.claims.admin === true ? "authorized" : "unauthorized");
        });

        return unsubscribe;
    }, [location.pathname]);

    if (status === "checking") return null;
    if (status === "unauthorized") return <Navigate to="/login" replace />;

    return <>{props.children}</>;
};

export default AuthProtector;
