import React, { render, screen } from "@testing-library/react";

import FindOneByCollection from "./FindOneByCollection";

describe("FindOneByCollection", () => {
    it("exports the collection helper", () => {
        expect(FindOneByCollection).toBeTypeOf("function");
    });
});
