import { NextResponse } from "next/server";

const destinations = [
  {
    id: 1,
    name: "Bali",
    country: "Indonesia",
    description: "Beautiful beaches, temples and tropical landscapes.",
    price: 45000,
  },
  {
    id: 2,
    name: "Paris",
    country: "France",
    description: "Explore the Eiffel Tower, museums and French culture.",
    price: 85000,
  },
  {
    id: 3,
    name: "Dubai",
    country: "United Arab Emirates",
    description: "Experience luxury shopping, desert safaris and skyscrapers.",
    price: 55000,
  },
  {
    id: 4,
    name: "Maldives",
    country: "Maldives",
    description: "Relax on beautiful beaches and enjoy crystal-clear waters.",
    price: 65000,
  },
  {
    id: 5,
    name: "Switzerland",
    country: "Switzerland",
    description: "Discover mountains, lakes and beautiful European scenery.",
    price: 120000,
  },
];

export async function GET() {
  return NextResponse.json(destinations);
}