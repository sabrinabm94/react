import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import DeleteData from "@/shared/services/database/DeleteData";
import FindAllByCollection from "@/shared/services/database/FindAllByCollection";
import UpdateData from "@/shared/services/database/UpdateData";
import ShowData from "@/features/admin/components/ShowData";

vi.mock("@/shared/services/database/DeleteData", () => ({
    default: vi.fn(),
}));

vi.mock("@/shared/services/database/FindAllByCollection", () => ({
    default: vi.fn(),
}));

vi.mock("@/shared/services/database/UpdateData", () => ({
    default: vi.fn(),
}));

describe("ShowData", () => {
    const record = {
        id: "contact-1",
        address: "Chicago, US",
        content: "Contact us and we will respond soon.",
        email: "contact@example.com",
        file: "legacy-image-reference",
        fileUrl: "another-legacy-image-reference",
        phone: "+00 1515151515",
    };

    beforeEach(() => {
        vi.clearAllMocks();
        FindAllByCollection.mockResolvedValue([record]);
        DeleteData.mockResolvedValue(undefined);
        UpdateData.mockResolvedValue(undefined);
    });

    it("edits an existing record and replaces its legacy image field", async () => {
        const user = userEvent.setup();
        const imageUrl = "https://images.example.com/contact-map.jpg";

        render(
            <ShowData
                collection="contactElements"
                registerTitleInList="address"
            />
        );

        await user.click(screen.getByRole("button", { name: "Register list" }));
        await screen.findByText("Chicago, US");
        await user.click(
            screen.getByRole("button", { name: "Editar Chicago, US" })
        );

        await user.clear(screen.getByLabelText(/address/i));
        await user.type(screen.getByLabelText(/address/i), "Boston, US");
        await user.type(screen.getByLabelText(/image url/i), imageUrl);
        await user.click(
            screen.getByRole("button", { name: "Salvar alterações" })
        );

        expect(
            screen.getByRole("dialog", { name: "Confirmar edição" })
        ).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Salvar" }));

        await waitFor(() =>
            expect(UpdateData).toHaveBeenCalledWith(
                "contactElements",
                "contact-1",
                {
                    id: "contact-1",
                    address: "Boston, US",
                    content: "Contact us and we will respond soon.",
                    email: "contact@example.com",
                    phone: "+00 1515151515",
                    imageUrl,
                }
            )
        );
        expect(await screen.findByText("Boston, US")).toBeInTheDocument();
        expect(UpdateData.mock.calls[0][2]).not.toHaveProperty("file");
        expect(UpdateData.mock.calls[0][2]).not.toHaveProperty("fileUrl");
    });

    it("requires confirmation before deleting a record by its ID", async () => {
        const user = userEvent.setup();

        render(
            <ShowData
                collection="contactElements"
                registerTitleInList="address"
            />
        );

        await user.click(screen.getByRole("button", { name: "Register list" }));
        await screen.findByText("Chicago, US");
        await user.click(
            screen.getByRole("button", { name: "Excluir Chicago, US" })
        );

        expect(DeleteData).not.toHaveBeenCalled();
        await user.click(screen.getByRole("button", { name: "Excluir" }));

        await waitFor(() =>
            expect(DeleteData).toHaveBeenCalledWith(
                "contactElements",
                "contact-1"
            )
        );
        expect(screen.queryByText("Chicago, US")).not.toBeInTheDocument();
    });

    it("allows editing a portfolio record without an image URL", async () => {
        const user = userEvent.setup();
        const portfolioRecord = {
            id: "portfolio-1",
            title: "Jolteon",
            subtitle: "Electric type",
            imageUrl: "",
        };
        FindAllByCollection.mockResolvedValue([portfolioRecord]);

        render(
            <ShowData
                collection="portfolioElements"
                registerTitleInList="title"
            />
        );

        await user.click(screen.getByRole("button", { name: "Register list" }));
        await screen.findByText("Jolteon");
        await user.click(screen.getByRole("button", { name: "Editar Jolteon" }));

        const imageUrl = screen.getByLabelText(/image url/i);
        expect(imageUrl).not.toBeRequired();
        expect(
            screen.getByRole("button", { name: "Salvar alterações" })
        ).toBeEnabled();

        await user.click(
            screen.getByRole("button", { name: "Salvar alterações" })
        );
        await user.click(screen.getByRole("button", { name: "Salvar" }));

        await waitFor(() =>
            expect(UpdateData).toHaveBeenCalledWith(
                "portfolioElements",
                "portfolio-1",
                portfolioRecord
            )
        );
    });
});
