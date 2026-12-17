import React, { useEffect, useRef, useState } from "react";
import Alert from "@/shared/ui/Alert/Alert";
import FormValidityContext from "@/shared/contexts/FormValidityContext";
import {
    auth,
    signInWithEmailAndPassword,
    signOut,
} from "@/infrastructure/firebase/firebase-auth";

const RegisterOrLoginUser = (props) => {
    const [error, setError] = useState(null);
    const [isFormValid, setIsFormValid] = useState(false);
    const formRef = useRef(null);

    useEffect(() => {
        setIsFormValid(formRef.current?.checkValidity() ?? false);
    }, []);

    const updateFormValidity = (event) => {
        const target = event.target;
        if (
            target instanceof HTMLElement &&
            target.matches("input, textarea, select")
        ) {
            target.dataset.userEdited = "true";
        }

        setIsFormValid(event.currentTarget.checkValidity());
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const formElement = event.currentTarget;
        if (!formElement.reportValidity()) return;

        const email = formElement.elements.namedItem(props.email)?.value;
        const password = formElement.elements.namedItem(props.password)?.value;
        if (!email || !password) {
            setError("Preencha todos os campos obrigatórios.");
            return;
        }

        if (props.action !== "login") {
            setError("O cadastro público de usuários não está habilitado.");
            return;
        }

        setError(null);
        try {
            const userCredential = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );
            const token = await userCredential.user.getIdTokenResult(true);
            if (token.claims.admin !== true) {
                await signOut(auth);
                setError("Acesso restrito a administradores.");
                return;
            }

            props.onAuthChange?.(true);
        } catch (loginError) {
            console.error("Could not sign in:", loginError);
            setError("Não foi possível entrar. Verifique suas credenciais e tente novamente.");
        }
    };

    return (
        <FormValidityContext.Provider value={isFormValid}>
            <form
                ref={formRef}
                onSubmit={handleSubmit}
                onInput={updateFormValidity}
                onChange={updateFormValidity}
                className={props.className}
                id={props.id}
                data-testid="register-or-login-user-component"
            >
                {props.children}
                {error && <Alert type="danger" message={error} />}
            </form>
        </FormValidityContext.Provider>
    );
};

export default RegisterOrLoginUser;
