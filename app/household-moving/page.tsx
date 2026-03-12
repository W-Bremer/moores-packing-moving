import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Household Moving Springfield MO | Moore's Packing & Moving",
  description:
    "Trust Moore's Packing and Moving for a smooth, stress-free household move in the Springfield area. Full-service residential moving from start to finish.",
};

export default function HouseholdMovingPage() {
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
            <span className="text-white">Household Moving</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 max-w-3xl">
            Household Moving. Trust Moore&apos;s Packing and Moving for a Smooth, Stress-Free Household Move in the Springfield Area
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Your household move is more than just transporting boxes — it&apos;s about relocating your life.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Full-Service Residential Moving – Start to Finish
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                At Moore&apos;s Packing &amp; Moving, we understand that moving your home is one of life&apos;s most significant events. Our experienced team handles every aspect of your residential move with the utmost care and professionalism — from carefully packing your most fragile items to safely transporting your furniture and delivering everything to your new home.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Professional packing & wrapping",
                  "Furniture disassembly & assembly",
                  "Loading & unloading",
                  "Transport & delivery",
                  "Unpacking services",
                  "Short & long-term storage",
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
                Get A Free Quote <ArrowRight size={16} />
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1586864387789-628af9feed72?w=800&q=80"
                alt="Household moving service"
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
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Moving Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Packing", desc: "We carefully pack all your items using premium materials." },
              { step: "02", title: "Loading", desc: "Your belongings are loaded securely onto our moving trucks." },
              { step: "03", title: "Transport", desc: "Safe and efficient transportation to your new home." },
              { step: "04", title: "Unloading & Unpacking", desc: "We unload and help unpack everything in your new space." },
            ].map((s) => (
              <div key={s.step} className="bg-white rounded-xl p-6 shadow text-center">
                <div
                  style={{ backgroundColor: "#1b2a4a" }}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-extrabold mx-auto mb-4"
                >
                  {s.step}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Get Your Free Quote</h2>
          <p className="text-gray-600 text-center mb-8">No obligation. We&apos;ll get back to you within 24 hours.</p>
          <div className="bg-gray-50 rounded-2xl p-8 shadow">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
