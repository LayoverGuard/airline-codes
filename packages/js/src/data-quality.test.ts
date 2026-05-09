import { describe, expect, it } from "vitest";
import { airlines } from "./index";

describe("airlines data quality", () => {
    it("has no duplicate IATA codes", () => {
        const seen = new Set<string>();
        const duplicates = new Set<string>();

        for (const airline of airlines) {
            if (seen.has(airline.iataCode)) {
                duplicates.add(airline.iataCode);
            }

            seen.add(airline.iataCode);
        }

        expect([...duplicates]).toEqual([]);
    });

    it("has uppercase IATA codes", () => {
        const invalidCodes = airlines
            .map((airline) => airline.iataCode)
            .filter((iataCode) => iataCode !== iataCode.toUpperCase());

        expect(invalidCodes).toEqual([]);
    });

    it("has valid 2-character IATA codes", () => {
        const invalidCodes = airlines
            .map((airline) => airline.iataCode)
            .filter((iataCode) => !/^[A-Z0-9]{2}$/.test(iataCode));

        expect(invalidCodes).toEqual([]);
    });

    it("has non-empty airline names", () => {
        const invalidAirlines = airlines.filter(
            (airline) => airline.name.trim().length === 0
        );

        expect(invalidAirlines).toEqual([]);
    });
});
