
import { Train } from './types';

export const COLORS = {
  primary: '#0B57D0', // Material 3 primary blue
  surface: '#FFFFFF',
  background: '#F8FAFD',
  onSurface: '#1F1F1F',
  outline: '#747775',
};

export const MOCK_TRAINS: Train[] = [
  {
    id: 't1',
    number: '12002',
    name: 'Shatabdi Express',
    from: 'New Delhi (NDLS)',
    to: 'Bhopal (BPL)',
    departureTime: '06:00',
    arrivalTime: '14:30',
    duration: '8h 30m',
    classes: [
      { type: 'General', fare: 450, availableSeats: 120 },
      { type: '3A', fare: 1250, availableSeats: 45 },
      { type: '2A', fare: 1850, availableSeats: 12 },
      { type: '1A', fare: 2450, availableSeats: 4 },
    ]
  },
  {
    id: 't2',
    number: '12952',
    name: 'Rajdhani Express',
    from: 'Mumbai (MMCT)',
    to: 'New Delhi (NDLS)',
    departureTime: '16:40',
    arrivalTime: '08:35',
    duration: '15h 55m',
    classes: [
      { type: '3A', fare: 2100, availableSeats: 8 },
      { type: '2A', fare: 3200, availableSeats: 2 },
      { type: '1A', fare: 4500, availableSeats: 5 },
    ]
  },
  {
    id: 't3',
    number: '12137',
    name: 'Punjab Mail',
    from: 'Mumbai (CSMT)',
    to: 'Firozpur (FZR)',
    departureTime: '19:35',
    arrivalTime: '05:10',
    duration: '33h 35m',
    classes: [
      { type: 'General', fare: 380, availableSeats: 200 },
      { type: 'Sleeper', fare: 720, availableSeats: 40 },
      { type: '3A', fare: 1650, availableSeats: 15 },
    ]
  }
];

export const STATIONS = [
  "New Delhi (NDLS)",
  "Mumbai Central (MMCT)",
  "Howrah Junction (HWH)",
  "Chennai Central (MAS)",
  "Bangalore City (SBC)",
  "Bhopal Junction (BPL)",
  "Pune Junction (PUNE)",
  "Ahmedabad Junction (ADI)"
];
