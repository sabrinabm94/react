import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
    auth,
    signInWithEmailAndPassword,
    signOut,
} from "@/infrastructure/firebase/firebase-auth";
import RegisterOrLoginUser from "./RegisterOrLoginUser";
import Button from "@/shared/ui/Button/Button";
import Input from "@/shared/ui/forms/Input";

vi.mock("@/infrastructure/firebase/firebase-auth", () => ({
    auth: {},
    signInWithEmailAndPassword: vi.fn(),
    signOut: vi.fn(),
    onAuthStateChanged: vi.fn(),
}));

function renderCredentialsForm({
    action = "login",
    onAuthChange = vi.fn(),
} = {}) {
    render(
        <RegisterOrLoginUser
            action={action}
            email="email"
            password="password"
            onAuthChange={onAuthChange}
        >
            <Input type="email" name="email" placeholder="Email" required />
            <Input
                type="password"
                name="password"
                placeholder="Password"
                required
            />
            <Button type="submit" text="Submit" />
        </RegisterOrLoginUser>
    );

    return onAuthChange;
}

async function enterValidCredentials(user) {
    await user.type(screen.getByLabelText(/^email/i), "admin@example.com");
    await user.type(screen.getByLabelText(/^password/i), "correct-password");
}

describe("RegisterOrLoginUser authentication", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        signInWithEmailAndPassword.mockResolvedValue({
            user: {
                getIdTokenResult: vi.fn().mockResolvedValue({
                    claims: { admin: true },
                }),
            },
        });
        signOut.mockResolvedValue(undefined);
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("authenticates and signals success only for an admin claim", async () => {
        const user = userEvent.setup();
        const getIdTokenResult = vi.fn().mockResolvedValue({
            claims: { admin: true },
        });
        const onAuthChange = renderCredentialsForm();
        signInWithEmailAndPassword.mockResolvedValue({
            user: { getIdTokenResult },
        });

        await enterValidCredentials(user);
        await user.click(screen.getByRole("button", { name: "Submit" }));

        await waitFor(() => expect(onAuthChange).toHaveBeenCalledWith(true));
        expect(signInWithEmailAndPassword).toHaveBeenCalledWith(
            auth,
            "admin@example.com",
            "correct-password"
        );
        expect(getIdTokenResult).toHaveBeenCalledWith(true);
        expect(signOut).not.toHaveBeenCalled();
    });

    it("signs out users without the admin claim", async () => {
        const user = userEvent.setup();
        const onAuthChange = vi.fn();
        signInWithEmailAndPassword.mockResolvedValue({
            user: {
                getIdTokenResult: vi.fn().mockResolvedValue({
                    claims: { admin: false },
                }),
            },
        });

        renderCredentialsForm({ onAuthChange });
        await enterValidCredentials(user);
        await user.click(screen.getByRole("button", { name: "Submit" }));

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Acesso restrito a administradores."
        );
        expect(signOut).toHaveBeenCalledWith(auth);
        expect(onAuthChange).not.toHaveBeenCalled();
    });

    it("displays a generic error when Firebase sign-in fails", async () => {
        const user = userEvent.setup();
        signInWithEmailAndPassword.mockRejectedValue(
            new Error("Invalid credentials")
        );
        vi.spyOn(console, "error").mockImplementation(() => {});

        renderCredentialsForm();
        await enterValidCredentials(user);
        await user.click(screen.getByRole("button", { name: "Submit" }));

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Não foi possível entrar. Verifique suas credenciais e tente novamente."
        );
    });

    it("does not allow public registration", async () => {
        const user = userEvent.setup();
        renderCredentialsForm({ action: "register" });

        await enterValidCredentials(user);
        await user.click(screen.getByRole("button", { name: "Submit" }));

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "O cadastro público de usuários não está habilitado."
        );
        expect(signInWithEmailAndPassword).not.toHaveBeenCalled();
    });
});
