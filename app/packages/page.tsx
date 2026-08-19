"use client";

import { useEffect, useState } from "react";

interface TravelPackage {
  id: number;
  title: string;
  destination: string;
  duration: string;
  price: number;
  type: string;
}

export default function PackagesPage() {
  const [packages, setPackages] = useState<TravelPackage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPackages() {
      try {
        const response = await fetch("/api/packages");

        if (!response.ok) {
          throw new Error("Failed to fetch packages");
        }

        const data = await response.json();

        setPackages(data);
      } catch (error) {
        console.error("Error fetching packages:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPackages();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 px-5 py-12">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 text-center">

          <h1 className="text-4xl font-bold text-blue-800">
            Travel Packages
          </h1>

          <p className="mt-3 text-gray-600">
            Explore our exciting travel packages
          </p>

        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-lg font-semibold text-blue-600">
            Loading packages...
          </p>
        )}

        {/* Package Cards */}
        {!loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {packages.map((pkg) => (

              <div
                key={pkg.id}
                className="overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >

                {/* Image Placeholder */}
                <div className="flex h-44 items-center justify-center bg-blue-100 text-6xl">
                  ✈️
                </div>

                {/* Package Details */}
                <div className="p-6">

                  <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                    {pkg.type}
                  </span>

                  <h2 className="mt-4 text-2xl font-bold text-gray-800">
                    {pkg.title}
                  </h2>

                  <p className="mt-2 font-medium text-gray-600">
                    📍 {pkg.destination}
                  </p>

                  <p className="mt-2 text-gray-600">
                    🗓️ {pkg.duration}
                  </p>

                  <div className="mt-5 flex items-center justify-between">

                    <p className="text-xl font-bold text-green-600">
                      ₹{pkg.price.toLocaleString("en-IN")}
                    </p>

                    <button className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">
                      Book Now
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>

    </main>
  );
}