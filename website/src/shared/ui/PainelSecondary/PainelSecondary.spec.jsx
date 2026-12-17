import React, { render, screen } from "@testing-library/react";

import PainelSecondary from "@/shared/ui/PainelSecondary/PainelSecondary";

describe("PainelSecondary", () => {
    const collection = "GreatCollection";
    const data = {
        id: 1,
        title: "A great painel",
        subtitle: "Great painel to see",
        content: "Look to this painel",
        link: "/signup"
    };
    it("Shoud render the component", () => {
        render(<PainelSecondary
            collection={collection}
            dataId={data.id}
            title={data.title}
            subtitle={data.subtitle}
            content={data.content}
            link={data.link}
        />);
        let component = screen.getByTestId("painel-secondary-component");
        expect(component).toBeInTheDocument();
        expect(component.tagName).toBe("ARTICLE");
        expect(screen.getByRole("link", { name: "See more" })).toBeInTheDocument();
    });
});