"use client";

import { useEffect, useState } from "react";

interface Destination {
  id: number;
  name: string;
  country: string;
  description: string;
  price: number;
}

interface BookingForm {
  name: string;
  email: string;
  destination: string;
  travelDate: string;
  travellers: number;
}

export default function CSRPage() {
  // -----------------------------
  // Destination State
  // -----------------------------

  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // -----------------------------
  // Booking State
  // -----------------------------

  const [booking, setBooking] = useState<BookingForm>({
    name: "",
    email: "",
    destination: "",
    travelDate: "",
    travellers: 1,
  });

  const [submitted, setSubmitted] = useState(false);

  // -----------------------------
  // Fetch Destination API
  // -----------------------------

  useEffect(() => {
    async function fetchDestinations() {
      try {
        const response = await fetch("/api/destinations");

        if (!response.ok) {
          throw new Error("Failed to fetch destinations");
        }

        const data = await response.json();

        setDestinations(data);
      } catch (error) {
        console.error("Error:", error);
        setError("Unable to load destinations.");
      } finally {
        setLoading(false);
      }
    }

    fetchDestinations();
  }, []);

  // -----------------------------
  // Handle Form Changes
  // -----------------------------

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;

    setBooking((previous) => ({
      ...previous,
      [name]: name === "travellers" ? Number(value) : value,
    }));

    setSubmitted(false);
  }

  // -----------------------------
  // Submit Booking
  // -----------------------------

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(booking),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed");
      }

      console.log("Booking Response:", data);

      setSubmitted(true);
    } catch (error) {
      console.error("Booking Error:", error);
      setSubmitted(false);

      alert("Unable to submit booking.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">

      <div className="mx-auto max-w-7xl">

        {/* ================================= */}
        {/* HEADING */}
        {/* ================================= */}

        <div className="mb-10 text-center">

          <div className="mb-4 text-5xl">
            ✈️
          </div>

          <h1 className="text-4xl font-bold text-emerald-400 md:text-5xl">
            Travel Destinations
          </h1>

          <p className="mt-3 text-lg text-slate-300">
            Explore amazing destinations around the world
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Data fetched using Client-Side Rendering
          </p>

        </div>


        {/* ================================= */}
        {/* LOADING */}
        {/* ================================= */}

        {loading && (
          <div className="rounded-xl bg-slate-800 p-8 text-center shadow-xl">
            <p className="font-semibold text-emerald-400">
              Loading destinations...
            </p>
          </div>
        )}


        {/* ================================= */}
        {/* ERROR */}
        {/* ================================= */}

        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-950 p-6 text-center">
            <p className="font-semibold text-red-400">
              {error}
            </p>
          </div>
        )}


        {/* ================================= */}
        {/* DESTINATION CARDS */}
        {/* ================================= */}

        {!loading && !error && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {destinations.map((destination) => (

              <div
                key={destination.id}
                className="rounded-2xl border border-slate-700 bg-slate-800 p-6 shadow-xl transition hover:-translate-y-1 hover:border-emerald-500 hover:shadow-2xl"
              >

                <div className="mb-5 flex h-40 items-center justify-center rounded-xl bg-emerald-950 text-6xl">
                  🌍
                </div>

                <h2 className="text-2xl font-bold text-white">
                  {destination.name}
                </h2>

                <p className="mt-1 font-semibold text-emerald-400">
                  {destination.country}
                </p>

                <p className="mt-3 leading-relaxed text-slate-300">
                  {destination.description}
                </p>

                <p className="mt-5 text-xl font-bold text-emerald-400">
                  ₹{destination.price.toLocaleString("en-IN")}
                </p>

              </div>

            ))}

          </div>
        )}


        {/* ================================= */}
        {/* BOOKING FORM */}
        {/* ================================= */}

        <section className="mx-auto mt-16 max-w-2xl rounded-2xl border border-slate-700 bg-slate-800 p-6 shadow-2xl md:p-8">

          <div className="mb-8 text-center">

            <div className="text-5xl">
              📝
            </div>

            <h2 className="mt-4 text-3xl font-bold text-white">
              Book Your Trip
            </h2>

            <p className="mt-2 text-slate-300">
              Fill in your details to plan your next adventure.
            </p>

          </div>


          {/* ================================= */}
          {/* BOOKING CONFIRMATION */}
          {/* ================================= */}

          {submitted && (
            <div className="mb-6 rounded-xl border border-emerald-500/40 bg-emerald-950 p-5">

              <h3 className="text-xl font-bold text-emerald-400">
                ✅ Booking Confirmed!
              </h3>

              <p className="mt-1 text-sm text-emerald-300">
                Your booking request has been submitted successfully.
              </p>

              <div className="mt-4 space-y-2 rounded-lg bg-slate-800 p-4 text-sm text-slate-200">

                <p>
                  <strong>Name:</strong> {booking.name}
                </p>

                <p>
                  <strong>Email:</strong> {booking.email}
                </p>

                <p>
                  <strong>Destination:</strong> {booking.destination}
                </p>

                <p>
                  <strong>Travel Date:</strong> {booking.travelDate}
                </p>

                <p>
                  <strong>Travellers:</strong> {booking.travellers}
                </p>

              </div>

            </div>
          )}


          {/* ================================= */}
          {/* FORM */}
          {/* ================================= */}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* Name */}

            <div>

              <label
                htmlFor="name"
                className="mb-2 block font-semibold text-slate-200"
              >
                Full Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                value={booking.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-3 text-white placeholder-slate-400 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-900"
              />

            </div>


            {/* Email */}

            <div>

              <label
                htmlFor="email"
                className="mb-2 block font-semibold text-slate-200"
              >
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={booking.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-3 text-white placeholder-slate-400 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-900"
              />

            </div>


            {/* Destination */}

            <div>

              <label
                htmlFor="destination"
                className="mb-2 block font-semibold text-slate-200"
              >
                Destination
              </label>

              <select
                id="destination"
                name="destination"
                value={booking.destination}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-3 text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-900"
              >

                <option value="">
                  Select a destination
                </option>

                {destinations.map((destination) => (

                  <option
                    key={destination.id}
                    value={destination.name}
                  >
                    {destination.name}
                  </option>

                ))}

              </select>

            </div>


            {/* Travel Date */}

            <div>

              <label
                htmlFor="travelDate"
                className="mb-2 block font-semibold text-slate-200"
              >
                Travel Date
              </label>

              <input
                id="travelDate"
                name="travelDate"
                type="date"
                value={booking.travelDate}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-3 text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-900"
              />

            </div>


            {/* Travellers */}

            <div>

              <label
                htmlFor="travellers"
                className="mb-2 block font-semibold text-slate-200"
              >
                Number of Travellers
              </label>

              <input
                id="travellers"
                name="travellers"
                type="number"
                min="1"
                max="20"
                value={booking.travellers}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-3 text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-900"
              />

            </div>


            {/* Submit */}

            <button
              type="submit"
              className="w-full rounded-lg bg-emerald-600 px-5 py-3 font-bold text-white transition hover:bg-emerald-500"
            >
              ✈️ Book Now
            </button>

          </form>

        </section>


        {/* ================================= */}
        {/* CSR EXPLANATION */}
        {/* ================================= */}

        <section className="mx-auto mt-14 max-w-4xl rounded-xl border border-emerald-500/20 bg-slate-800 p-6 text-center shadow-xl">

          <h2 className="text-2xl font-bold text-emerald-400">
            Client-Side Rendering
          </h2>

          <p className="mt-3 leading-relaxed text-slate-300">
            This page fetches travel data in the browser using
            <strong className="text-white"> useEffect()</strong> and stores
            the data using
            <strong className="text-white"> useState()</strong>.
            The booking form also uses client-side state and event handling.
          </p>

        </section>

      </div>

    </main>
  );
}