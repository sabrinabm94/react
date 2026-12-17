import React, { render, screen } from "@testing-library/react";
import Picture from "@/shared/ui/Picture/Picture";

describe("Picture", () => {
    const message = "Be careful!";
    //fit("Shoud render the component", () => {
    it("Shoud render the component", () => {
        const data = {
            url: "/",
            className: "picture",
            alt: "picture",
        };
        render(
            <Picture url={data.url} className={data.className} alt={data.alt} />
        );
        let component = screen.getByTestId("picture-component");
        expect(component).toBeInTheDocument();
        expect(component.tagName).toBe("IMG");
        expect(component).toHaveAttribute("alt", "picture");
        expect(screen.getByRole("img", { name: "picture" })).toBe(component);
    });
});
