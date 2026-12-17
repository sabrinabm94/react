import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

import LoginUser from "@/features/auth/pages/LoginUser";

vi.mock("@/features/auth/components/RegisterOrLoginUser/RegisterOrLoginUser", () => ({
    default: ({ children, onAuthChange }) => (
        <div>
            <button type="button" onClick={() => onAuthChange(true)}>
                Complete sign-in
            </button>
            {children}
        </div>
    ),
}));

function CurrentPath() {
    const location = useLocation();
    return <output data-testid="current-path">{location.pathname}</output>;
}

describe("LoginUser", () => {
    it("redirects to the admin area after login without requiring an auth callback", async () => {
        const user = userEvent.setup();

        render(
            <MemoryRouter initialEntries={["/login"]}>
                <Routes>
                    <Route path="/login" element={<LoginUser />} />
                    <Route
                        path="/admin/company"
                        element={<p>Admin area</p>}
                    />
                </Routes>
                <CurrentPath />
            </MemoryRouter>
        );

        await user.click(
            screen.getByRole("button", { name: "Complete sign-in" })
        );

        expect(screen.getByText("Admin area")).toBeInTheDocument();
        expect(screen.getByTestId("current-path")).toHaveTextContent(
            "/admin/company"
        );
    });
});
