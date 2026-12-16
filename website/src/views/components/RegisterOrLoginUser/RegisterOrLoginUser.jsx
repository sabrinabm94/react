import React, { useState, useEffect } from "react";
import Alert from "../Alert/Alert";
import {
    auth,
    signInWithEmailAndPassword,
    signOut,
} from "../../../firebase-auth";

const RegisterOrLoginUser = (props) => {
    const [error, setError] = useState(null);
    useEffect(() => {
        registerOrLoginUser();
    }, []);
    
    const registerOrLoginUser = () => {
        const buttonElement = document.querySelector(`#${props.button}`);

        if (buttonElement && buttonElement !== undefined) {
            buttonElement.addEventListener("click", () => {
                const formElement = document.querySelector(`#${props.id}`);

                if (formElement) {
                    let authObject = {
                        email: null,
                        password: null,
                    };

                    const loginEmailElement = formElement.querySelector(
                        `#${props.email}`
                    );
                    const loginPasswordElement = formElement.querySelector(
                        `#${props.password}`
                    );

                    if (loginEmailElement && loginEmailElement !== undefined) {
                        authObject.email = loginEmailElement.value;
                    }

                    if (
                        loginPasswordElement &&
                        loginPasswordElement !== undefined
                    ) {
                        authObject.password = loginPasswordElement.value;
                    }

                    if (
                        authObject.email &&
                        authObject.password &&
                        authObject.email !== "" &&
                        authObject.password !== ""
                    ) {
                        const { action } = props;

                        if (action === "login") {
                            signInWithEmailAndPassword(
                                auth,
                                authObject.email,
                                authObject.password
                            )
                                .then(async (userCredential) => {
                                    if (!userCredential) return;

                                    const token = await userCredential.user.getIdTokenResult(true);
                                    if (token.claims.admin !== true) {
                                        await signOut(auth);
                                        setError("Acesso restrito a administradores.");
                                        return;
                                    }

                                    window.location.href = "/admin/company";
                                })
                                .catch((err) => {
                                    alert(err);
                                });
                        }
                    } else {
                        let err = "Preencha todos os campos obrigatórios!";
                        setError(err);
                    }
                }
            });
        }
    };

    return (
        <form
            className={props.className}
            id={props.id}
            data-testid="register-or-login-user-component"
        >
            {props.children}
            {error && <Alert type="danger" message={error} />}
        </form>
    );
};

export default RegisterOrLoginUser;
