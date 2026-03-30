export type SeatPreference = "window" | "aisle" | "extra_legroom";
export type CabinClass = "economy" | "business" | "first";

export interface SearchRequest {
  origin: string;
  destination: string;
  date: string;
  cabin?: CabinClass;
  seatPreferences: SeatPreference[];
}

export interface NormalizedSeat {
  seatNumber: string;
  row: number;
  column: string;
  type: SeatPreference[];
  available: boolean;
  cabinClass: CabinClass;
}

export interface RankedFlight {
  flightId: string;
  airline: string;
  flightNumber: string;
  departure: string;
  arrival: string;
  duration: number;
  price: number;
  seatFitScore: number;
  bestMatchingSeats: NormalizedSeat[];
}

export interface SeatMapData {
  flight: Omit<RankedFlight, "seatFitScore" | "bestMatchingSeats">;
  seats: NormalizedSeat[];
  seatMap: SeatMapRow[];
}

export interface SeatMapRow {
  row: number;
  seats: NormalizedSeat[];
}

export interface HandoffValidateRequest {
  flightId: string;
  seatId: string;
}

export interface HandoffValidateResponse {
  valid: boolean;
  airlineUrl?: string;
  deepLink?: string;
  error?: string;
}

export interface HandoffEventRequest {
  flightId: string;
  seatId?: string;
  action: "validate" | "click" | "return";
}

export interface HandoffEventResponse {
  logged: true;
}
