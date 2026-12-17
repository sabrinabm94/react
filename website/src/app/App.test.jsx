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
});
