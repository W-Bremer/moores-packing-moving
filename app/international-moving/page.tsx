import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight, Globe } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "International Moving Services | Moore's Packing & Moving Springfield MO",
  description:
    "Moving internationally from Springfield, MO? Moore's Packing & Moving offers expert international relocation services as an authorized National Van Lines agent.",
};

export default function InternationalMovingPage() {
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
            <span className="text-white">International Moving</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 max-w-3xl">
            International Moving Services — Relocate Anywhere in the World
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Expert international relocation from Springfield, MO to any destination worldwide
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">World-Class International Moving</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Moving internationally requires careful planning and expertise. As an authorized National Van Lines agent, Moore&apos;s Packing &amp; Moving has the global network to manage your international relocation from start to finish — customs documentation, air and sea freight, and delivery to your new home anywhere in the world.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We handle all the complexity so you can focus on your new beginning. From military overseas moves to civilian international relocations, we&apos;ve done it all.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Customs documentation assistance",
                  "Air and sea freight options",
                  "Military overseas move specialists",
                  "Door-to-door delivery worldwide",
                  "International storage solutions",
                  "100+ countries covered",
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
                Get International Quote <ArrowRight size={16} />
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80"
                alt="International moving airplane cargo"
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
          <Globe size={48} className="text-yellow-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">Moving to 100+ Countries</h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-6">
            Through our National Van Lines partnership, we have access to a global network that ensures safe, reliable international delivery.
          </p>
          <div className="flex justify-center gap-8 mt-6">
            {[
              { value: "100+", label: "Countries" },
              { value: "40+", label: "Years Experience" },
              { value: "Air/Sea", label: "Freight Options" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-extrabold text-yellow-400">{stat.value}</div>
                <div className="text-blue-200 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Plan Your International Move</h2>
          <p className="text-gray-600 text-center mb-8">Tell us your destination and we&apos;ll create a custom international moving plan.</p>
          <div className="bg-gray-50 rounded-2xl p-8 shadow">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
