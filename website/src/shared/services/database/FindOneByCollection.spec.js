import { beforeEach, describe, expect, it, vi } from "vitest";

const { findAllByCollection } = vi.hoisted(() => ({
    findAllByCollection: vi.fn(),
}));

vi.mock("@/shared/services/database/FindAllByCollection", () => ({
    default: findAllByCollection,
}));

import FindOneByCollection from "@/shared/services/database/FindOneByCollection";

describe("FindOneByCollection", () => {
    beforeEach(() => {
        findAllByCollection.mockReset();
    });

    it("returns the most recent record from the collection", async () => {
        const latestRecord = { id: "latest", title: "Latest record" };
        findAllByCollection.mockResolvedValue([
            { id: "older", title: "Older record" },
            latestRecord,
        ]);

        await expect(FindOneByCollection("companyElements")).resolves.toBe(
            latestRecord
        );
        expect(findAllByCollection).toHaveBeenCalledWith("companyElements");
    });

    it("returns null when the collection is empty", async () => {
        findAllByCollection.mockResolvedValue([]);

        await expect(FindOneByCollection("companyElements")).resolves.toBeNull();
    });

    it("propagates collection read errors", async () => {
        const error = new Error("Permission denied");
        findAllByCollection.mockRejectedValue(error);

        await expect(FindOneByCollection("companyElements")).rejects.toBe(error);
    });
});
