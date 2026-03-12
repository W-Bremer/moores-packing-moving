import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight, Lock, Thermometer, Clock, Shield } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Storage Services Springfield MO | Moore's Packing & Moving",
  description:
    "Secure short-term and long-term storage solutions in Springfield, MO. Climate-controlled facility with flexible options for homes and businesses.",
};

const features = [
  { icon: <Lock size={24} />, title: "Secure Facility", desc: "24/7 security monitoring and restricted access." },
  { icon: <Thermometer size={24} />, title: "Climate Controlled", desc: "Protect temperature-sensitive items year-round." },
  { icon: <Clock size={24} />, title: "Flexible Terms", desc: "Short-term or long-term — whatever you need." },
  { icon: <Shield size={24} />, title: "Insured Storage", desc: "Your belongings are protected while in our care." },
];

export default function StorageServicesPage() {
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
            <span className="text-white">Storage Services</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Secure Storage Solutions in Springfield, MO
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Flexible short-term and long-term storage for your home or business
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Safe, Secure, and Flexible Storage</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Whether you need to store your belongings during a home renovation, between moves, or for any other reason, Moore&apos;s Packing &amp; Moving offers convenient and secure storage solutions tailored to your needs.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Short-term and long-term options",
                  "Climate-controlled units available",
                  "Military storage specialists",
                  "Accessible and convenient location",
                  "Professional loading and unloading",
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
                Ask About Storage <ArrowRight size={16} />
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80"
                alt="Storage facility"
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
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Storage Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-xl p-6 shadow text-center">
                <div
                  style={{ backgroundColor: "#1b2a4a" }}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white mx-auto mb-4"
                >
                  {f.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Get Storage Pricing</h2>
          <p className="text-gray-600 text-center mb-8">Fill out the form below and we&apos;ll send you a custom quote.</p>
          <div className="bg-gray-50 rounded-2xl p-8 shadow">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
