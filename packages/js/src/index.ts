import airlinesJson from "../../../data/airlines.json";

export type Airline = {
    iataCode: string;
    name: string;
};

export const airlines = airlinesJson as readonly Airline[];

export const airlinesByIata: Readonly<Record<string, string>> = Object.freeze(
    Object.fromEntries(
        airlines.map((airline) => [airline.iataCode, airline.name])
    )
);

export function normalizeAirlineIataCode(code: string): string {
    return code.trim().toUpperCase();
}

export function getAirlineNameByIata(code: string): string | null {
    return airlinesByIata[normalizeAirlineIataCode(code)] ?? null;
}

export function hasAirlineIataCode(code: string): boolean {
    return normalizeAirlineIataCode(code) in airlinesByIata;
}

export function getAirlineByIata(code: string): Airline | null {
    const normalizedCode = normalizeAirlineIataCode(code);
    const name = airlinesByIata[normalizedCode];

    if (!name) {
        return null;
    }

    return {
        iataCode: normalizedCode,
        name
    };
}
