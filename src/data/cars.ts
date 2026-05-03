import prado from "@/assets/car-prado.jpg";
import gle from "@/assets/car-gle.jpg";
import corolla from "@/assets/car-corolla.jpg";
import tucson from "@/assets/car-tucson.jpg";
import patrol from "@/assets/car-patrol.jpg";
import vitara from "@/assets/car-vitara.jpg";

export type Car = {
  id: string;
  name: string;
  brand: string;
  year: number;
  km: number;
  transmission: "Automatic" | "Manual";
  fuel: "Petrol" | "Diesel" | "Hybrid";
  price: number; // ETB
  image: string;
  badge?: string;
  bodyType: "SUV" | "Sedan" | "Hatchback";
};

export const cars: Car[] = [
  { id: "prado", name: "Land Cruiser Prado", brand: "Toyota", year: 2022, km: 15000, transmission: "Automatic", fuel: "Diesel", price: 7850000, image: prado, badge: "Featured", bodyType: "SUV" },
  { id: "gle", name: "GLE 350", brand: "Mercedes-Benz", year: 2023, km: 8000, transmission: "Automatic", fuel: "Petrol", price: 9500000, image: gle, badge: "New Arrival", bodyType: "SUV" },
  { id: "corolla", name: "Corolla", brand: "Toyota", year: 2019, km: 62000, transmission: "Automatic", fuel: "Petrol", price: 1850000, image: corolla, bodyType: "Sedan" },
  { id: "tucson", name: "Tucson", brand: "Hyundai", year: 2021, km: 34000, transmission: "Automatic", fuel: "Petrol", price: 3200000, image: tucson, badge: "Hot deal", bodyType: "SUV" },
  { id: "patrol", name: "Patrol Y62", brand: "Nissan", year: 2021, km: 22000, transmission: "Automatic", fuel: "Petrol", price: 6600000, image: patrol, bodyType: "SUV" },
  { id: "vitara", name: "Vitara", brand: "Suzuki", year: 2020, km: 45000, transmission: "Manual", fuel: "Petrol", price: 2150000, image: vitara, bodyType: "SUV" },
];

export const formatETB = (n: number) =>
  new Intl.NumberFormat("en-ET", { maximumFractionDigits: 0 }).format(n);
