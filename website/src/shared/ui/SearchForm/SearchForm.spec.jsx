/* eslint-disable testing-library/no-node-access */
import React, { render, screen } from "@testing-library/react";

import SearchForm from "@/shared/ui/SearchForm/SearchForm";

describe("SearchForm", () => {
    const buttonText = "Search";
    it("Shoud render the component", () => {
        render(<SearchForm />);

        const form = screen.getByTestId("form-component");

        expect(form).toBeInTheDocument();
        expect(form.getElementsByClassName("input")).toHaveLength(1);
        expect(form.getElementsByClassName("button")).toHaveLength(1);
    });

    it("Shoud render the button with text", () => {
        render(<SearchForm />);

        const form = screen.getByTestId("form-component");
        const component = form.getElementsByClassName("button")[0];

        expect(component).toBeInTheDocument();
        expect(component).toHaveTextContent(buttonText);
    });
});