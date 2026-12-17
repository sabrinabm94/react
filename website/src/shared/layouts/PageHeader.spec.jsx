import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import PageHeader from "@/shared/layouts/PageHeader";
import FindOneByCollection from "@/shared/services/database/FindOneByCollection";

vi.mock("@/shared/services/database/FindOneByCollection", () => ({
    default: vi.fn(),
}));

describe("PageHeader", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("renders the configured company title and content", async () => {
        FindOneByCollection.mockResolvedValue({
            name: "Sabrina Company",
            content: "Company information",
        });

        render(<PageHeader />);

        expect(await screen.findByText("Sabrina Company")).toBeInTheDocument();
        expect(screen.getByText("Company information")).toBeInTheDocument();
    });

    it("shows a clear message when no company header data exists", async () => {
        FindOneByCollection.mockResolvedValue(null);

        render(<PageHeader />);

        await waitFor(() =>
            expect(
                screen.getByText("Company information has not been configured.")
            ).toBeInTheDocument()
        );
    });
});
