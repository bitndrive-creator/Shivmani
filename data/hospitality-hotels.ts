export type HospitalityHotel = {
  name: string;
  location: string;
  rooms: string;
  img: string;
};

export const HOSPITALITY_HOTELS: HospitalityHotel[] = [
  { name: 'The Oberoi Udaivilas', location: 'Udaipur, Rajasthan', rooms: '87 Suites', img: '/images/hotel-oberoi.jpg' },
  { name: 'Taj Lake Palace', location: 'Udaipur, Rajasthan', rooms: '83 Rooms', img: '/images/hotel-taj.jpg' },
  { name: 'Aman New Delhi', location: 'New Delhi', rooms: '182 Rooms', img: '/images/hotel-aman.jpg' },
  { name: 'Six Senses Fort Barwara', location: 'Rajasthan', rooms: '48 Suites', img: '/images/hotel-sixsenses.jpg' },
];
