
export type TrainClass = 'General' | 'Sleeper' | '3A' | '2A' | '1A';

export interface TrainClassInfo {
  type: TrainClass;
  fare: number;
  availableSeats: number;
}

export interface Train {
  id: string;
  number: string;
  name: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  classes: TrainClassInfo[];
}

export interface Passenger {
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
}

export interface Booking {
  id: string;
  trainId: string;
  trainName: string;
  trainNumber: string;
  date: string;
  from: string;
  to: string;
  class: TrainClass;
  passengers: Passenger[];
  totalFare: number;
  status: 'Confirmed' | 'Cancelled';
  pnr: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export type Screen = 'LOGIN' | 'SIGNUP' | 'HOME' | 'RESULTS' | 'SEAT_SELECTION' | 'PASSENGER_DETAILS' | 'CONFIRMATION' | 'BOOKINGS' | 'PROFILE';
