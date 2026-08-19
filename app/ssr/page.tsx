interface Destination {
  id: number;
  name: string;
  country: string;
  description: string;
  price: number;
}

async function getDestinations(): Promise<Destination[]> {
  const response = await fetch(
    "http://localhost:3000/api/destinations",
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch destinations");
  }

  return response.json();
}

export default async function SSRPage() {
  const destinations = await getDestinations();

  return (
    <main className="min-h-screen bg-gray-100 px-5 py-12">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 text-center">

          <h1 className="text-4xl font-bold text-blue-800">
            Travel Destinations
          </h1>

          <p className="mt-3 text-gray-600">
            Data fetched using Server-Side Rendering
          </p>

        </div>


        {/* Destination Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {destinations.map((destination) => (

            <div
              key={destination.id}
              className="rounded-xl bg-white p-6 shadow-md transition hover:shadow-xl"
            >

              <div className="mb-4 flex h-40 items-center justify-center rounded-lg bg-blue-100 text-5xl">
                🌍
              </div>

              <h2 className="text-2xl font-bold text-gray-800">
                {destination.name}
              </h2>

              <p className="mt-1 font-medium text-blue-600">
                {destination.country}
              </p>

              <p className="mt-3 text-gray-600">
                {destination.description}
              </p>

              <p className="mt-4 text-lg font-bold text-green-600">
                ₹{destination.price.toLocaleString("en-IN")}
              </p>

            </div>

          ))}

        </div>

      </div>

    </main>
  );
}