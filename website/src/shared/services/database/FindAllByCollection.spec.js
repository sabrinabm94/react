import { beforeEach, describe, expect, it, vi } from "vitest";
const { getMock } = vi.hoisted(() => ({
    getMock: vi.fn(),
}));

vi.mock("@/infrastructure/firebase/firebase-database", () => ({
    db: {},
    databaseRef: vi.fn(() => ({})),
    child: vi.fn(() => ({})),
    get: getMock,
}));

import FindAllByCollection from "@/shared/services/database/FindAllByCollection";

describe("FindAllByCollection", () => {
    beforeEach(() => {
        getMock.mockReset();
    });

    it("flattens the form wrapper in exported database records", async () => {
        getMock.mockResolvedValue({
            exists: () => true,
            val: () => ({
                "-nested": {
                    form: {
                        id: "-nested",
                        title: "Nested record",
                    },
                },
                "-direct": {
                    title: "Direct record",
                },
            }),
        });

        await expect(FindAllByCollection("portfolioElements")).resolves.toEqual([
            { id: "-nested", title: "Nested record" },
            { id: "-direct", title: "Direct record" },
        ]);
    });

    it("returns an empty list when the collection has no records", async () => {
        getMock.mockResolvedValue({ exists: () => false });

        await expect(FindAllByCollection("portfolioElements")).resolves.toEqual([]);
    });
});
