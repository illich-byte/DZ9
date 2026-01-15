import { ITransportations } from "../interfaces/ITransportation";

export const getTransportations = async (): Promise<ITransportations[]> => {
  return [
    {
      id: 1,
      code: "TR-001",
      fromCityName: "Kyiv",
      fromCountryName: "Ukraine",
      toCityName: "Lviv",
      toCountryName: "Ukraine",
      departureTime: "2026-01-20 08:00",
      arrivalTime: "2026-01-20 14:00",
      seatsTotal: 50,
      seatsAvailable: 12,
      statusName: "Available",
      price: "500",
    },
    {
      id: 2,
      code: "TR-002",
      fromCityName: "Odesa",
      fromCountryName: "Ukraine",
      toCityName: "Kharkiv",
      toCountryName: "Ukraine",
      departureTime: "2026-01-22 09:30",
      arrivalTime: "2026-01-22 18:00",
      seatsTotal: 40,
      seatsAvailable: 5,
      statusName: "Available",
      price: "650",
    },
  ];
};
