import React, { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Input from "@/shared/ui/forms/Input";

describe("Input", () => {
    const data = {
        type: "text",
        className: "input",
        name: "name",
        placeholder: "Name",
        required: true,
    };
    it("Shoud render the component", () => {
        render(
            <Input
                type={data.type}
                className={data.className}
                name={data.name}
                placeholder={data.placeholder}
                required={data.required}
            />
        );
        let component = screen.getByTestId("input-component");
        expect(component).toBeInTheDocument();
        expect(
            screen.getByText("*", { selector: ".required-symbol" })
        ).toBeInTheDocument();
    });

    it("toggles password visibility with an accessible control", async () => {
        const user = userEvent.setup();

        render(
            <Input
                type="password"
                name="password"
                placeholder="Password"
                required={true}
            />
        );

        const passwordInput = screen.getByLabelText(/Password/);
        expect(passwordInput).toHaveAttribute("type", "password");

        await user.click(screen.getByRole("button", { name: "Mostrar senha" }));
        expect(passwordInput).toHaveAttribute("type", "text");

        await user.click(screen.getByRole("button", { name: "Ocultar senha" }));
        expect(passwordInput).toHaveAttribute("type", "password");
    });
});
