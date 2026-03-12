import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight, Monitor, Box, LayoutGrid, Package } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Office Moving Springfield MO | Moore's Packing & Moving",
  description:
    "Move your entire Springfield office without lifting a finger. Minimal downtime, complete furniture & IT disassembly, and professional packing.",
};

const officeServices = [
  { icon: <LayoutGrid size={24} />, title: "Complete Furniture Disassembly", desc: "Every desk, chair, and cubicle disassembled and reassembled at the new location." },
  { icon: <Monitor size={24} />, title: "Computer & IT Packing", desc: "Full computer disassembly, cable labeling, and anti-static packing for all equipment." },
  { icon: <Box size={24} />, title: "Cubicle Disassembly", desc: "Complete cubicle teardown and reassembly — we handle the entire process." },
  { icon: <Package size={24} />, title: "Miscellaneous Item Boxing", desc: "All office supplies, documents, and equipment carefully boxed and labeled." },
];

export default function OfficeMovingPage() {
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
            <span className="text-white">Office Moving</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 max-w-3xl">
            Move Your Entire Springfield Office Without Lifting a Finger
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            The Moore&apos;s Difference — Effortless Office Moving
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Minimize Downtime, Maximize Efficiency</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Your IT infrastructure is the heart of your business. That&apos;s why we treat every piece of equipment with extreme care — from servers to monitors to networking equipment. Our trained office movers know how to pack and transport sensitive electronics without damage.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We coordinate every aspect of your office move to minimize disruption to your operations. Weekend and after-hours moves are available to ensure zero impact on your business day.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Free pre-move assessment",
                  "Weekend & after-hours moves available",
                  "IT equipment specialists",
                  "Complete furniture disassembly & assembly",
                  "Inventory management",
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
                Get Office Moving Quote <ArrowRight size={16} />
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                alt="Office moving service"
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
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Office Moving Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {officeServices.map((svc) => (
              <div key={svc.title} className="bg-white rounded-xl p-6 shadow hover:shadow-md transition-shadow flex gap-4">
                <div
                  style={{ backgroundColor: "#1b2a4a" }}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0"
                >
                  {svc.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{svc.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{svc.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Plan Your Office Move</h2>
          <p className="text-gray-600 text-center mb-8">Fill out the form and we&apos;ll schedule a free assessment.</p>
          <div className="bg-gray-50 rounded-2xl p-8 shadow">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
