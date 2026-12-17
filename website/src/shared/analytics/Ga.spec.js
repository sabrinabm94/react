import { afterEach, describe, expect, it, vi } from "vitest";
import initializeGa from "@/shared/analytics/Ga";

describe("initializeGa", () => {
    afterEach(() => {
        vi.unstubAllEnvs();
        delete window.dataLayer;
    });

    it("uses the measurement ID from the Vite environment", () => {
        vi.stubEnv("VITE_FIREBASE_MEASUREMENT_ID", "G-TEST-ID");
        window.dataLayer = [];

        initializeGa();

        expect(Array.from(window.dataLayer[1])).toEqual([
            "config",
            "G-TEST-ID",
        ]);
    });

    it("does not initialize without a measurement ID", () => {
        vi.stubEnv("VITE_FIREBASE_MEASUREMENT_ID", "");

        expect(initializeGa()).toBeNull();
    });
});
