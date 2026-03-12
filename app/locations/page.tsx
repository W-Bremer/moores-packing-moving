import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Locations | Moore's Packing & Moving",
  description:
    "Moore's Packing & Moving serves all of Southwest Missouri from two locations: Springfield and Mt Vernon. Serving a 100-mile radius.",
};

const locations = [
  {
    city: "Springfield",
    address: "2215 N Burton Ave",
    cityState: "Springfield, MO 65803",
    phone: "(417) 461-6108",
    email: "moorespackingandmoving@gmail.com",
    isPrimary: true,
  },
  {
    city: "Mt Vernon",
    address: "7857 Lawrence 1105",
    cityState: "Mt Vernon, MO 65712",
    phone: "(417) 461-6108",
    email: "moorespackingandmoving@gmail.com",
    isPrimary: false,
  },
];

const cities = [
  "Aurora", "Branson", "Camdenton", "Ozark", "Republic", "Springfield",
  "Nixa", "Joplin", "Monett", "Carthage", "Nevada", "Bolivar",
  "Lebanon", "Rolla", "West Plains", "Poplar Bluff", "Cape Girardeau",
  "Mountain Grove", "Ava", "Cassville",
];

export default function LocationsPage() {
  return (
    <div>
      {/* Hero */}
      <section
        style={{ background: "linear-gradient(135deg, #1b2a4a 0%, #2d4a7a 100%)" }}
        className="py-20 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Our Locations</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Serving Southwest Missouri within a 100-mile radius
          </p>
          <nav className="mt-4 text-blue-300 text-sm">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/about-us" className="hover:text-white">About Us</Link>
            <span className="mx-2">›</span>
            <span className="text-white">Locations</span>
          </nav>
        </div>
      </section>

      {/* Location Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {locations.map((loc) => (
              <div
                key={loc.city}
                className="rounded-2xl overflow-hidden shadow-lg border border-gray-100"
              >
                <div style={{ backgroundColor: "#1b2a4a" }} className="p-6 text-white">
                  <h2 className="text-2xl font-bold">{loc.city}</h2>
                  {loc.isPrimary && (
                    <span className="inline-block mt-1 bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                      Primary Office
                    </span>
                  )}
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} style={{ color: "#1b2a4a" }} className="mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900">{loc.address}</div>
                      <div className="text-gray-600">{loc.cityState}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={18} style={{ color: "#1b2a4a" }} />
                    <a href="tel:4174616108" className="text-blue-700 hover:underline font-semibold">
                      {loc.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail size={18} style={{ color: "#1b2a4a" }} />
                    <a href={`mailto:${loc.email}`} className="text-blue-700 hover:underline text-sm">
                      {loc.email}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Cities We Serve</h2>
          <p className="text-gray-600 text-center mb-10">
            We serve communities within 100 miles of Springfield, MO
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {cities.map((city) => (
              <span
                key={city}
                style={{ backgroundColor: "#1b2a4a" }}
                className="text-white text-sm px-4 py-2 rounded-full"
              >
                {city}
              </span>
            ))}
            <span className="bg-gray-300 text-gray-700 text-sm px-4 py-2 rounded-full">
              + 20 more locations
            </span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#32373c" }} className="py-14 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Move?</h2>
          <p className="text-gray-300 mb-6">Contact us today for a free, no-obligation quote.</p>
          <Link
            href="/contact-us"
            className="inline-block bg-yellow-400 text-gray-900 font-bold px-8 py-4 rounded hover:bg-yellow-300 transition-colors"
          >
            Get A Free Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
