import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import App from "@/app/App";

vi.mock("@/shared/services/database/FindAllByCollection", () => ({
    default: () => Promise.resolve([]),
}));

vi.mock("@/shared/services/database/FindOneByCollection", () => ({
    default: () => Promise.resolve(null),
}));

describe("App", () => {
    it("renders the application shell", () => {
        render(<App />);

        expect(screen.getByTestId("app-component")).toBeInTheDocument();
    });

    it("renders the footer attribution with the current year", () => {
        render(<App />);

        const attribution = screen.getByText(/Developed by/);
        const profileLink = screen.getByRole("link", { name: "Sabrinabm94" });

        expect(attribution).toHaveTextContent(
            `© ${new Date().getFullYear()} - All Rights Reserved`,
        );
        expect(profileLink).toHaveAttribute(
            "href",
            "https://linkedin.com/in/sabrinabm94",
        );
        expect(profileLink).toHaveAttribute("rel", "noopener noreferrer");
    });
});
