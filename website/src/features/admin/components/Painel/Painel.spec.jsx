import React, { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Painel from "@/features/admin/components/Painel/Painel";
import DeleteData from "@/shared/services/database/DeleteData";

vi.mock("@/shared/services/database/DeleteData", () => ({
    default: vi.fn(),
}));

describe("Painel", () => {
    const collection = "AwesomeCollection";
    const data = {
        id: 1,
        title: "One painel",
        subtitle: "Awesome painel",
        content: "Look to this message"
    };

    beforeEach(() => {
        vi.clearAllMocks();
        DeleteData.mockResolvedValue(undefined);
    });

    it("Shoud render the component", () => {
        render(<Painel
            collection={collection}
            dataId={data.id}
            title={data.title}
            subtitle={data.subtitle}
            content={data.content}
        />);
        let component = screen.getByTestId("painel-component");
        expect(component).toBeInTheDocument();
    });

    it("deletes the record by its ID and notifies the parent after success", async () => {
        const user = userEvent.setup();
        const onDelete = vi.fn();

        render(
            <Painel
                collection={collection}
                dataId={data.id}
                title={data.title}
                onDelete={onDelete}
            />
        );

        await user.click(screen.getByRole("button", { name: /remover contato/i }));

        expect(DeleteData).not.toHaveBeenCalled();
        await user.click(screen.getByRole("button", { name: "Excluir" }));

        expect(DeleteData).toHaveBeenCalledWith(collection, data.id);
        await waitFor(() => expect(onDelete).toHaveBeenCalledWith(data.id));
    });

    it("shows an error and keeps the parent record when deletion fails", async () => {
        const user = userEvent.setup();
        DeleteData.mockRejectedValue(new Error("Permission denied"));
        const onDelete = vi.fn();

        render(
            <Painel
                collection={collection}
                dataId={data.id}
                title={data.title}
                onDelete={onDelete}
            />
        );

        await user.click(screen.getByRole("button", { name: /remover contato/i }));
        await user.click(screen.getByRole("button", { name: "Excluir" }));

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Não foi possível remover este contato. Tente novamente."
        );
        expect(onDelete).not.toHaveBeenCalled();
    });
});