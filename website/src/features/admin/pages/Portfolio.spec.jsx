import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import Portfolio from "./Portfolio";

vi.mock("@/features/admin/components/ShowData", () => ({
    default: () => null,
}));

describe("Admin Portfolio form", () => {
    it("allows submission without an image URL", async () => {
        const user = userEvent.setup();
        render(<Portfolio />);

        const imageUrl = screen.getByLabelText(/image url/i);
        expect(imageUrl).not.toBeRequired();

        await user.type(screen.getByLabelText(/^title/i), "Project");
        await user.type(screen.getByLabelText(/^subtitle/i), "Description");

        expect(screen.getByRole("button", { name: "Submit" })).toBeEnabled();
    });
});
