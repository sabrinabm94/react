import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
    db: {},
    databaseRef: vi.fn(),
    push: vi.fn(),
    set: vi.fn(),
    remove: vi.fn(),
}));

vi.mock("@/infrastructure/firebase/firebase-database", () => mocks);

import DeleteData from "./DeleteData";
import SetData from "./SetData";
import UpdateData from "./UpdateData";

describe("Firebase database mutation services", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mocks.databaseRef.mockImplementation((database, path) => ({
            database,
            path,
        }));
        mocks.push.mockReturnValue({ key: "generated-id" });
        mocks.set.mockResolvedValue(undefined);
        mocks.remove.mockResolvedValue(undefined);
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("creates a record in the selected collection and returns its generated ID", async () => {
        const form = { title: "Project" };
        const result = await SetData("portfolioElements", form);

        expect(mocks.databaseRef).toHaveBeenCalledWith(
            mocks.db,
            "portfolioElements"
        );
        expect(mocks.push).toHaveBeenCalledWith({
            database: mocks.db,
            path: "portfolioElements",
        });
        expect(mocks.set).toHaveBeenCalledWith(
            { key: "generated-id" },
            form
        );
        expect(result).toEqual({ title: "Project", id: "generated-id" });
    });

    it("rejects invalid create data and propagates database write failures", async () => {
        await expect(SetData("", {})).rejects.toThrow(
            "Invalid collection or form data"
        );

        const error = new Error("Write failed");
        mocks.set.mockRejectedValue(error);
        await expect(
            SetData("portfolioElements", { title: "Project" })
        ).rejects.toBe(error);
    });

    it("updates only the requested record and validates its arguments", async () => {
        const form = { id: "record-1", title: "Updated" };
        await UpdateData("portfolioElements", "record-1", form);

        expect(mocks.databaseRef).toHaveBeenCalledWith(
            mocks.db,
            "portfolioElements/record-1"
        );
        expect(mocks.set).toHaveBeenCalledWith(
            {
                database: mocks.db,
                path: "portfolioElements/record-1",
            },
            form
        );
        await expect(
            UpdateData("portfolioElements", "", form)
        ).rejects.toThrow("Invalid collection, id, or form data");
    });

    it("deletes only the requested record", async () => {
        await DeleteData("contactElements", "contact-1");

        expect(mocks.databaseRef).toHaveBeenCalledWith(
            mocks.db,
            "contactElements/contact-1"
        );
        expect(mocks.remove).toHaveBeenCalledWith({
            database: mocks.db,
            path: "contactElements/contact-1",
        });
    });

    it("rejects invalid delete arguments and propagates deletion failures", async () => {
        await expect(DeleteData("contactElements", "")).rejects.toThrow(
            "Invalid collection or id"
        );

        const error = new Error("Delete failed");
        mocks.remove.mockRejectedValue(error);
        vi.spyOn(console, "error").mockImplementation(() => {});

        await expect(
            DeleteData("contactElements", "contact-1")
        ).rejects.toBe(error);
        expect(console.error).toHaveBeenCalledWith(
            "Error deleting item with id: contact-1",
            error
        );
    });
});
