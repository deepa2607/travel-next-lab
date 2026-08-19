import { NextResponse } from "next/server";

const packages = [
  {
    id: 1,
    title: "Bali Adventure",
    destination: "Bali, Indonesia",
    duration: "5 Days / 4 Nights",
    price: 45000,
    type: "Adventure",
  },
  {
    id: 2,
    title: "Paris Experience",
    destination: "Paris, France",
    duration: "6 Days / 5 Nights",
    price: 85000,
    type: "Cultural",
  },
  {
    id: 3,
    title: "Dubai Luxury",
    destination: "Dubai, UAE",
    duration: "5 Days / 4 Nights",
    price: 55000,
    type: "Luxury",
  },
  {
    id: 4,
    title: "Maldives Escape",
    destination: "Maldives",
    duration: "4 Days / 3 Nights",
    price: 65000,
    type: "Relaxation",
  },
  {
    id: 5,
    title: "Swiss Adventure",
    destination: "Switzerland",
    duration: "7 Days / 6 Nights",
    price: 120000,
    type: "Adventure",
  },
];

export async function GET() {
  return NextResponse.json(packages);
}