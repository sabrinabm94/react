import React, { render, screen } from "@testing-library/react";

import Carousel from "@/shared/ui/Carousel/Carousel";

describe("Carousel", () => {
    const data = [
        {
            id: 1,
            title: "Hello",
            subtitle: "World",
        },
        {
            id: 2,
            title: "Goodbye",
            subtitle: "People",
        },
    ];
    it("Shoud render the component", () => {
        render(
            <Carousel elements={data} />
        );
        let component = screen.getByTestId("carousel-component");
        expect(component).toBeInTheDocument();
        expect(
            screen.getByRole("button", { name: "Previous slide" })
        ).toBeInTheDocument();
        expect(
            screen.getByRole("button", { name: "Go to slide 1" })
        ).toBeInTheDocument();
    });
});
