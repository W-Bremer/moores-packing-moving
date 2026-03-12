import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Professional Packing Services | Moore's Packing & Moving Springfield MO",
  description:
    "Superior packing services for your move. From fragile items to furniture, we pack everything safely so it arrives in perfect condition.",
};

const packingTypes = [
  {
    title: "Fragile Items",
    desc: "Bubble wrap, double-walled boxes, and custom crating for your most delicate belongings.",
  },
  {
    title: "Furniture",
    desc: "Heavy-duty padding, shrink wrap, and disassembly for safe furniture transport.",
  },
  {
    title: "Appliances",
    desc: "Proper padding and securing to prevent damage during transportation.",
  },
  {
    title: "Electronics",
    desc: "Anti-static wrap, cord labeling, and original or custom packaging.",
  },
  {
    title: "Clothing",
    desc: "Wardrobe boxes keep your clothes hanging and wrinkle-free during the move.",
  },
  {
    title: "Outdoor Items",
    desc: "Weatherproof protection for patio furniture, grills, and outdoor equipment.",
  },
];

export default function PackingPage() {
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
            <span className="text-white">Packing</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Superior Packing Services for Your Move
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Professional packing that ensures your belongings arrive safely — every time.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Proper Packing is Crucial</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                The way your items are packed can be the difference between everything arriving intact or dealing with damaged valuables. Our professional packers use proven techniques and premium materials to ensure maximum protection for every item — from your everyday dishes to your most treasured heirlooms.
              </p>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Tailored Packing Based on Your Belongings</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                We don&apos;t use a one-size-fits-all approach. Every item gets the specific packing method it requires for safe transport.
              </p>
              <ul className="space-y-3 mb-8">
                {["Best in class packing materials", "Experienced, trained packers", "Efficient — save time and effort", "Full inventory tracking"].map((item) => (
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
                Get A Packing Quote <ArrowRight size={16} />
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                alt="Professional packing services"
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
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">What We Pack</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {packingTypes.map((type) => (
              <div key={type.title} className="bg-white rounded-xl p-6 shadow hover:shadow-md transition-shadow">
                <div
                  style={{ backgroundColor: "#1b2a4a" }}
                  className="w-3 h-8 rounded mb-4"
                />
                <h3 className="text-lg font-bold text-gray-900 mb-2">{type.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{type.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Request Packing Services</h2>
          <p className="text-gray-600 text-center mb-8">Tell us what you need packed and we&apos;ll give you a custom quote.</p>
          <div className="bg-gray-50 rounded-2xl p-8 shadow">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
