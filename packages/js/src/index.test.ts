import { describe, expect, it } from "vitest";
import {
    getAirlineByIata,
    getAirlineNameByIata,
    hasAirlineIataCode,
    normalizeAirlineIataCode,
} from "./index";

describe("airline IATA lookup", () => {
    it("normalizes IATA codes", () => {
        expect(normalizeAirlineIataCode(" ju ")).toBe("JU");
    });

    it("returns airline name by IATA code", () => {
        expect(getAirlineNameByIata("JU")).toBe("Air Serbia");
    });

    it("returns null for unknown IATA code", () => {
        expect(getAirlineNameByIata("ZZ")).toBeNull();
    });

    it("checks whether an IATA code exists", () => {
        expect(hasAirlineIataCode("JU")).toBe(true);
        expect(hasAirlineIataCode("ZZ")).toBe(false);
    });

    it("returns airline object by IATA code", () => {
        expect(getAirlineByIata("JU")).toEqual({
            iataCode: "JU",
            name: "Air Serbia",
        });
    });
});
