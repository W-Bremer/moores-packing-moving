import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, Truck, Shield, Users, Award } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "About Us | Moore's Packing & Moving",
  description:
    "Family-owned and operated for 40+ years, Moore's Packing & Moving is Springfield's most trusted moving company. State-licensed, bonded, and proud agents of National Van Lines.",
};

const values = [
  { icon: <Award size={24} />, title: "Quality", desc: "We deliver exceptional service on every move, big or small." },
  { icon: <Shield size={24} />, title: "Reliability", desc: "Count on us to show up on time and get the job done right." },
  { icon: <Truck size={24} />, title: "Efficiency", desc: "Streamlined processes that save you time and reduce stress." },
  { icon: <Users size={24} />, title: "Integrity", desc: "Honest, transparent pricing and communication throughout." },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section
        style={{ background: "linear-gradient(135deg, #1b2a4a 0%, #2d4a7a 100%)" }}
        className="py-20 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">About Us</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Trusted by Springfield families and businesses for over 40 years
          </p>
          <nav className="mt-4 text-blue-300 text-sm">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-white">About Us</span>
          </nav>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                At Moore&apos;s Packing &amp; Moving, our mission is to provide excellent moving services while ensuring a smooth and stress-free experience. We aim to handle every step of your relocation with care, efficiency and integrity.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                For over 40 years, we&apos;ve been the trusted choice for Springfield-area families and businesses. As a proud agent for National Van Lines, we offer both local and long-distance moving services with the same level of personal care that has defined us since day one.
              </p>
              <ul className="space-y-3">
                {[
                  "State-licensed and fully bonded",
                  "Family-owned and operated",
                  "Military move specialists",
                  "Proud agent for National Van Lines",
                  "Short-term and long-term storage solutions",
                  "24/7 customer support",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle size={18} style={{ color: "#1b2a4a" }} className="flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80"
                alt="Moore's Moving team"
                width={800}
                height={600}
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-xl p-6 shadow text-center">
                <div
                  style={{ backgroundColor: "#1b2a4a" }}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white mx-auto mb-4"
                >
                  {v.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ backgroundColor: "#1b2a4a" }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "40+", label: "Years in Business" },
              { value: "15k+", label: "Happy Customers" },
              { value: "4.9", label: "Star Rating" },
              { value: "2", label: "Locations in Missouri" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-extrabold text-yellow-400 mb-2">{stat.value}</div>
                <div className="text-blue-200 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Get In Touch</h2>
          <p className="text-gray-600 text-center mb-8">
            Ready to start your move? Contact us for a free, no-obligation quote.
          </p>
          <div className="bg-gray-50 rounded-2xl p-8 shadow">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
