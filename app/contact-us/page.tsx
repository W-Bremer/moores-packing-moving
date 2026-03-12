import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Moore's Packing & Moving",
  description:
    "Get in touch with Moore's Packing & Moving in Springfield, MO. Call (417) 461-6108 or fill out our form for a free moving quote.",
};

export default function ContactPage() {
  return (
    <div>
      {/* Hero */}
      <section
        style={{ background: "linear-gradient(135deg, #1b2a4a 0%, #2d4a7a 100%)" }}
        className="py-20 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Get your free, no-obligation moving quote today
          </p>
          <nav className="mt-4 text-blue-300 text-sm">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-white">Contact Us</span>
          </nav>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Get In Touch</h2>
              <p className="text-gray-600 mb-8">
                We&apos;re ready to help make your move as smooth as possible. Reach out by phone, email, or fill out the form and we&apos;ll get back to you within 24 hours.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div
                    style={{ backgroundColor: "#1b2a4a" }}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0"
                  >
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-1">Phone</div>
                    <a href="tel:4174616108" className="text-blue-700 hover:underline text-lg font-semibold">
                      (417) 461-6108
                    </a>
                    <div className="text-gray-500 text-sm mt-1">Available 24/7</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    style={{ backgroundColor: "#1b2a4a" }}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0"
                  >
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-1">Email</div>
                    <a
                      href="mailto:moorespackingandmoving@gmail.com"
                      className="text-blue-700 hover:underline break-all"
                    >
                      moorespackingandmoving@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    style={{ backgroundColor: "#1b2a4a" }}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0"
                  >
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-1">Springfield Office</div>
                    <p className="text-gray-600">2215 N Burton Ave<br />Springfield MO 65803</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    style={{ backgroundColor: "#1b2a4a" }}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0"
                  >
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-1">Mt Vernon Office</div>
                    <p className="text-gray-600">7857 Lawrence 1105<br />Mt Vernon, MO 65712</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    style={{ backgroundColor: "#1b2a4a" }}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0"
                  >
                    <Clock size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-1">Hours</div>
                    <p className="text-gray-600">Monday – Saturday: 8:00 AM – 6:00 PM<br />Emergency service available 24/7</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-gray-50 rounded-2xl p-8 shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Send Us a Message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Call Strip */}
      <section style={{ backgroundColor: "#1b2a4a" }} className="py-10 text-center">
        <p className="text-white text-xl font-bold">
          Have Any Questions? Don&apos;t Waste A Second.{" "}
          <a href="tel:4174616108" className="text-yellow-400 hover:text-yellow-300 underline">
            Call Us Now!! (417) 461-6108
          </a>
        </p>
      </section>
    </div>
  );
}
