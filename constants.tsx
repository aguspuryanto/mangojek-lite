
import React from 'react';
import { Bike, Car, Utensils, Grid, Home, History, CreditCard, User } from 'lucide-react';
import { Location, Driver, ServiceType, User as UserType } from './types';

export const MOCK_USER: UserType = {
  name: 'Budi Santoso',
  phone: '+62 812 3456 7890',
  walletBalance: 125000,
  photo: 'https://picsum.photos/seed/budi/100/100',
  customerRating: 4.9,
  totalRides: 42
};

export const MOCK_LOCATIONS: Location[] = [
  { id: '1', name: 'Rumah', address: 'Jl. Merdeka No. 45, Jakarta', lat: -6.2, lng: 106.81 },
  { id: '2', name: 'Kantor', address: 'Sudirman Central Business District', lat: -6.22, lng: 106.81 },
  { id: '3', name: 'Mall Indonesia', address: 'Kelapa Gading, Jakarta Utara', lat: -6.15, lng: 106.89 },
  { id: '4', name: 'Grand Indonesia', address: 'Jl. M.H. Thamrin No.1', lat: -6.19, lng: 106.82 }
];

export const MOCK_DRIVERS: Driver[] = [
  {
    id: 'd1',
    name: 'Andi Supriatna',
    phone: '08122334455',
    rating: 4.8,
    vehiclePlate: 'B 1234 ABC',
    vehicleModel: 'Honda Vario Black',
    lat: -6.205,
    lng: 106.815
  },
  {
    id: 'd2',
    name: 'Joko Widodo (Ojek)',
    phone: '08998877665',
    rating: 4.9,
    vehiclePlate: 'B 5678 XYZ',
    vehicleModel: 'Yamaha NMAX White',
    lat: -6.21,
    lng: 106.82
  }
];

export const SERVICES = [
  { id: 'GO-RIDE', name: 'GO-RIDE', icon: <Bike className="w-6 h-6 text-green-600" />, color: 'bg-green-100' },
  { id: 'GO-CAR', name: 'GO-CAR', icon: <Car className="w-6 h-6 text-blue-600" />, color: 'bg-blue-100' },
  { id: 'GO-FOOD', name: 'GO-FOOD', icon: <Utensils className="w-6 h-6 text-red-600" />, color: 'bg-red-100' },
  { id: 'LAINNYA', name: 'LAINNYA', icon: <Grid className="w-6 h-6 text-gray-600" />, color: 'bg-gray-100' },
];

export const NAV_ITEMS = [
  { id: 'HOME', label: 'Beranda', icon: <Home className="w-5 h-5" /> },
  { id: 'HISTORY', label: 'Pesanan', icon: <History className="w-5 h-5" /> },
  { id: 'WALLET', label: 'OjekPay', icon: <CreditCard className="w-5 h-5" /> },
  { id: 'PROFILE', label: 'Profil', icon: <User className="w-5 h-5" /> },
];
