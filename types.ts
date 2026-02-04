
export type ServiceType = 'GO-RIDE' | 'GO-CAR' | 'GO-FOOD' | 'LAINNYA';

export interface Location {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  rating: number;
  vehiclePlate: string;
  vehicleModel: string;
  lat: number;
  lng: number;
}

export enum OrderStatus {
  SEARCHING = 'SEARCHING',
  ACCEPTED = 'ACCEPTED',
  ARRIVING = 'ARRIVING',
  ON_WAY = 'ON_WAY',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'driver';
  text: string;
  timestamp: number;
}

export interface Order {
  id: string;
  pickup: Location;
  destination: Location;
  fare: number;
  status: OrderStatus;
  service: ServiceType;
  driver?: Driver;
  timestamp: number;
  chat?: ChatMessage[];
  userRatingForDriver?: number;
  driverRatingForUser?: number;
}

export interface User {
  name: string;
  phone: string;
  walletBalance: number;
  photo: string;
  customerRating: number;
  totalRides: number;
}

export type Screen = 'HOME' | 'SEARCH' | 'ORDERING' | 'ACTIVE_RIDE' | 'HISTORY' | 'WALLET' | 'PROFILE';
