import React from "react";
import { act, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
    auth,
    onAuthStateChanged,
} from "@/infrastructure/firebase/firebase-auth";
import AuthProtector from "./AuthProtector";

vi.mock("@/infrastructure/firebase/firebase-auth", () => ({
    auth: {},
    onAuthStateChanged: vi.fn(),
    signInWithEmailAndPassword: vi.fn(),
    signOut: vi.fn(),
}));

describe("AuthProtector", () => {
    let authObserver;
    let unsubscribe;

    beforeEach(() => {
        vi.clearAllMocks();
        authObserver = null;
        unsubscribe = vi.fn();
        onAuthStateChanged.mockImplementation((currentAuth, observer) => {
            authObserver = observer;
            return unsubscribe;
        });
    });

    function renderProtectedRoute() {
        return render(
            <MemoryRouter initialEntries={["/admin/company"]}>
                <Routes>
                    <Route
                        path="/admin/*"
                        element={
                            <AuthProtector>
                                <p>Protected admin content</p>
                            </AuthProtector>
                        }
                    />
                    <Route path="/login" element={<p>Login page</p>} />
                </Routes>
            </MemoryRouter>
        );
    }

    async function waitForAuthObserver() {
        await waitFor(() => expect(onAuthStateChanged).toHaveBeenCalled());
        expect(onAuthStateChanged).toHaveBeenCalledWith(
            auth,
            expect.any(Function)
        );
    }

    it("redirects unauthenticated users to login", async () => {
        renderProtectedRoute();
        await waitForAuthObserver();

        await act(async () => {
            await authObserver(null);
        });

        expect(await screen.findByText("Login page")).toBeInTheDocument();
        expect(
            screen.queryByText("Protected admin content")
        ).not.toBeInTheDocument();
    });

    it("allows an authenticated user with the admin claim", async () => {
        const user = {
            getIdTokenResult: vi.fn().mockResolvedValue({
                claims: { admin: true },
            }),
        };
        const { unmount } = renderProtectedRoute();
        await waitForAuthObserver();

        await act(async () => {
            await authObserver(user);
        });

        expect(screen.getByText("Protected admin content")).toBeInTheDocument();
        expect(user.getIdTokenResult).toHaveBeenCalledWith(true);

        unmount();
        expect(unsubscribe).toHaveBeenCalled();
    });

    it("redirects authenticated users without the admin claim", async () => {
        const user = {
            getIdTokenResult: vi.fn().mockResolvedValue({
                claims: { admin: false },
            }),
        };
        renderProtectedRoute();
        await waitForAuthObserver();

        await act(async () => {
            await authObserver(user);
        });

        expect(await screen.findByText("Login page")).toBeInTheDocument();
        expect(
            screen.queryByText("Protected admin content")
        ).not.toBeInTheDocument();
    });
});
