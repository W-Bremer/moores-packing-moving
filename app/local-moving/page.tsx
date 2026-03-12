import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Local Moving Springfield MO | Moore's Packing & Moving",
  description:
    "Expert, efficient local moving services in Springfield MO. Flat-rate and hourly pricing. Fully licensed & insured. 100-mile service radius.",
};

const cities = [
  "Aurora", "Branson", "Camdenton", "Ozark", "Republic", "Springfield",
  "Nixa", "Joplin", "Monett", "Carthage", "Bolivar", "Lebanon",
];

export default function LocalMovingPage() {
  return (
    <div>
      <section
        style={{ background: "linear-gradient(135deg, #1b2a4a 0%, #2d4a7a 100%)" }}
        className="py-20 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-blue-300 text-sm mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-white">Local Moving</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 max-w-3xl">
            Local Moving. Expert, Efficient, and Stress-Free Local Relocation Services
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Moving across town? Trust Moore&apos;s Packing and Moving, Springfield&apos;s go-to experts for quick, stress-free local moves.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Springfield&apos;s Trusted Local Movers</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Whether you&apos;re moving across the street or across Springfield, our experienced team handles your local move with the same care and professionalism as any long-distance relocation. We offer both flat-rate and hourly pricing options so you always know what to expect.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Fully Licensed & Insured",
                  "Flat-rate and hourly options",
                  "Personalized consultation",
                  "Professional packing available",
                  "Secure transportation",
                  "100-mile service radius",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-gray-700">
                    <CheckCircle size={16} style={{ color: "#1b2a4a" }} />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/contact-us"
                style={{ backgroundColor: "#32373c" }}
                className="inline-flex items-center gap-2 text-white px-6 py-3 rounded font-semibold hover:opacity-90 transition-opacity"
              >
                Get A Local Moving Quote <ArrowRight size={16} />
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                alt="Local moving truck"
                width={800}
                height={600}
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Cities We Serve</h2>
          <p className="text-gray-600 text-center mb-10 max-w-xl mx-auto">
            We serve communities within 100 miles of Springfield, MO — that&apos;s 20+ Missouri cities and counting.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {cities.map((city) => (
              <div key={city} className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow text-sm text-gray-700">
                <MapPin size={14} style={{ color: "#1b2a4a" }} />
                {city}
              </div>
            ))}
            <div className="flex items-center gap-2 bg-gray-200 rounded-full px-4 py-2 text-sm text-gray-600">
              + 20 more
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Get Your Free Quote</h2>
          <p className="text-gray-600 text-center mb-8">We&apos;ll get back to you within 24 hours with a no-obligation quote.</p>
          <div className="bg-gray-50 rounded-2xl p-8 shadow">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
