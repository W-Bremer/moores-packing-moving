import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight, Truck } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Nationwide Moving Services | Moore's Packing & Moving Springfield MO",
  description:
    "Moving from Springfield to anywhere in the U.S.? Moore's Packing & Moving is your partner for stress-free long-distance relocations. National Van Lines agent.",
};

export default function NationwideMovesPage() {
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
            <span className="text-white">Nationwide Moves</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 max-w-3xl">
            Nationwide Moves — Your Partner for Stress-Free Relocations in Springfield, MO
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            From Springfield to anywhere in the U.S. — we&apos;ve got you covered.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Long-Distance Moving Made Simple</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                As an authorized agent of National Van Lines, Moore&apos;s Packing &amp; Moving has the network and expertise to manage cross-country and coast-to-coast moves with the same care and attention you&apos;d expect from a local mover.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We provide secure, climate-controlled storage facilities with flexible options for when your new home isn&apos;t quite ready. Whether you&apos;re relocating for work, family, or a fresh start, we make the transition seamless.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "National Van Lines authorized agent",
                  "Moving to all 50 states",
                  "Secure, climate-controlled storage",
                  "Military relocation specialists",
                  "Full packing & unpacking services",
                  "Real-time shipment tracking",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle size={16} style={{ color: "#1b2a4a" }} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact-us"
                style={{ backgroundColor: "#32373c" }}
                className="inline-flex items-center gap-2 text-white px-6 py-3 rounded font-semibold hover:opacity-90 transition-opacity"
              >
                Get A Nationwide Quote <ArrowRight size={16} />
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&q=80"
                alt="Nationwide moving truck on highway"
                width={800}
                height={600}
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: "#1b2a4a" }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Truck size={48} className="text-yellow-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">National Van Lines Partner</h2>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Our National Van Lines partnership means you get the resources of a national network with the personal service of a local, family-owned company.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Personalized Consultation", desc: "We assess your specific needs and create a custom moving plan." },
              { title: "Professional Packing", desc: "Every item packed securely for the journey ahead." },
              { title: "Nationwide Delivery", desc: "On-time delivery to your new home, anywhere in the U.S." },
            ].map((step, i) => (
              <div key={step.title} className="bg-white rounded-xl p-6 shadow text-center">
                <div
                  style={{ backgroundColor: "#1b2a4a" }}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-extrabold mx-auto mb-4"
                >
                  {i + 1}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Plan Your Nationwide Move</h2>
          <p className="text-gray-600 text-center mb-8">Get a custom quote for your long-distance move.</p>
          <div className="bg-gray-50 rounded-2xl p-8 shadow">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
