import Link from "next/link";

export default function Home() {
  return (
    <main>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-cyan-500 px-5 py-20 text-center text-white md:py-28">

        <div className="mx-auto max-w-4xl">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest">
            Travel & Tourism
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">
            Explore the World
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-50 md:text-xl">
            Discover amazing destinations and exciting travel packages
            with Travel Explorer.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">

            <Link
              href="/ssr"
              className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 shadow hover:bg-gray-100"
            >
              Explore Destinations
            </Link>

            <Link
              href="/packages"
              className="rounded-lg border border-white px-6 py-3 font-semibold text-white hover:bg-white hover:text-blue-700"
            >
              View Packages
            </Link>

          </div>

        </div>

      </section>


      {/* Lab Demonstration */}
      <section className="bg-gray-100 px-5 py-14">

        <div className="mx-auto max-w-6xl">

          <div className="mb-10 text-center">

            <h2 className="text-3xl font-bold text-gray-800">
              Explore Our Travel Data
            </h2>

            <p className="mt-3 text-gray-600">
              This website demonstrates both Server-Side and Client-Side Rendering.
            </p>

          </div>


          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            {/* SSR Card */}
            <div className="rounded-xl bg-white p-8 shadow-md">

              <div className="text-5xl">
                🖥️
              </div>

              <h3 className="mt-5 text-2xl font-bold text-blue-700">
                Server-Side Rendering
              </h3>

              <p className="mt-3 text-gray-600">
                Travel destination data is fetched on the server
                and rendered before the page is sent to the browser.
              </p>

              <Link
                href="/ssr"
                className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
              >
                View SSR Page
              </Link>

            </div>


            {/* CSR Card */}
            <div className="rounded-xl bg-white p-8 shadow-md">

              <div className="text-5xl">
                💻
              </div>

              <h3 className="mt-5 text-2xl font-bold text-green-700">
                Client-Side Rendering
              </h3>

              <p className="mt-3 text-gray-600">
                Travel destination data is fetched in the browser
                using React state and effects.
              </p>

              <Link
                href="/csr"
                className="mt-6 inline-block rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
              >
                View CSR Page
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* Features */}
      <section className="bg-white px-5 py-14">

        <div className="mx-auto max-w-6xl">

          <h2 className="mb-10 text-center text-3xl font-bold text-gray-800">
            Why Travel Explorer?
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-xl bg-gray-50 p-6 text-center shadow">
              <div className="text-4xl">🌍</div>
              <h3 className="mt-4 font-bold">
                Global Destinations
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Discover destinations around the world.
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-6 text-center shadow">
              <div className="text-4xl">✈️</div>
              <h3 className="mt-4 font-bold">
                Travel Packages
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Find packages for different travel needs.
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-6 text-center shadow">
              <div className="text-4xl">📱</div>
              <h3 className="mt-4 font-bold">
                Responsive Design
              </h3>
              <p className="mt-2 text-gray-600">
                Designed for mobile, tablet and desktop.
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-6 text-center shadow">
              <div className="text-4xl">⚡</div>
              <h3 className="mt-4 font-bold">
                Next.js
              </h3>
              <p className="mt-2 text-gray-600">
                Built using Next.js and Tailwind CSS.
              </p>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}