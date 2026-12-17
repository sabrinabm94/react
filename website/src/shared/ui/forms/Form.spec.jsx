import React, { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Form from "@/shared/ui/forms/Form";
import Input from "@/shared/ui/forms/Input";
import Button from "@/shared/ui/Button/Button";
import SetData from "@/shared/services/database/SetData";

vi.mock("@/shared/services/database/SetData", () => ({
    default: vi.fn(),
}));

describe("Form", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        SetData.mockResolvedValue({ id: "new-record" });
    });

    it("Shoud render the component", () => {
        render(
            <Form className="form">
                <div className="row">
                    <div className="col-sm-10">
                        <Input
                            type="text"
                            className="input"
                            placeholder="form"
                            required={true}
                        />
                    </div>
                    <div className="col-sm-2">
                        <Button
                            text="form"
                            className="btn-danger btn-full"
                            type="button"
                            disabled={false}
                        />
                    </div>
                </div>
            </Form>
        );
        let component = screen.getByTestId("form-component");
        expect(component).toBeInTheDocument();
    });

    it("keeps submit disabled until required fields are valid and confirms before saving", async () => {
        const user = userEvent.setup();

        render(
            <Form
                collection="test"
                className="validated-form"
                confirmBeforeSubmit
            >
                <Input
                    type="email"
                    name="email"
                    required={true}
                />
                <Button type="submit" text="Save" />
            </Form>
        );

        const submitButton = screen.getByRole("button", { name: "Save" });
        const emailInput = screen.getByLabelText(/email/);
        expect(submitButton).toBeDisabled();
        expect(emailInput).not.toHaveAttribute("data-user-edited");
        expect(
            emailInput.matches(
                'input[data-user-edited="true"]:invalid:not(:disabled)'
            )
        ).toBe(false);

        await user.type(emailInput, "not-an-email");
        expect(submitButton).toBeDisabled();
        expect(emailInput).toHaveAttribute("data-user-edited", "true");
        expect(
            emailInput.matches(
                'input[data-user-edited="true"]:invalid:not(:disabled)'
            )
        ).toBe(true);

        await user.clear(emailInput);
        await user.type(emailInput, "user@example.com");
        await waitFor(() => expect(submitButton).toBeEnabled());

        await user.click(submitButton);
        expect(screen.getByRole("dialog")).toBeInTheDocument();
        expect(SetData).not.toHaveBeenCalled();

        await user.click(screen.getByRole("button", { name: "Sim" }));
        await waitFor(() => expect(SetData).toHaveBeenCalled());
    });

    it("does not save when the user cancels the confirmation", async () => {
        const user = userEvent.setup();

        render(
            <Form
                collection="test"
                className="cancelled-form"
                confirmBeforeSubmit
            >
                <Input type="text" name="title" required={true} />
                <Button type="submit" text="Save" />
            </Form>
        );

        await user.type(screen.getByLabelText(/title/), "A title");
        await user.click(screen.getByRole("button", { name: "Save" }));
        await user.click(screen.getByRole("button", { name: "Cancelar" }));

        expect(SetData).not.toHaveBeenCalled();
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("submits immediately when confirmation is not requested", async () => {
        const user = userEvent.setup();

        render(
            <Form collection="public-contact" className="public-form">
                <Input type="text" name="message" required={true} />
                <Button type="submit" text="Send" />
            </Form>
        );

        await user.type(screen.getByLabelText(/message/), "Hello");
        await user.click(screen.getByRole("button", { name: "Send" }));

        await waitFor(() => expect(SetData).toHaveBeenCalled());
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("saves an external image URL as a string", async () => {
        const user = userEvent.setup();
        const imageUrl = "https://images.example.com/project.jpg";

        render(
            <Form collection="portfolioElements" className="portfolio-form">
                <Input type="url" name="imageUrl" required={true} />
                <Button type="submit" text="Save" />
            </Form>
        );

        await user.type(screen.getByLabelText(/imageUrl/), imageUrl);
        await user.click(screen.getByRole("button", { name: "Save" }));

        await waitFor(() =>
            expect(SetData).toHaveBeenCalledWith("portfolioElements", {
                imageUrl,
            })
        );
    });
});
