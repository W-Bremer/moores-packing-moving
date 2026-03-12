"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Home,
  Package,
  Building2,
  Warehouse,
  MapPin,
  Shield,
  Star,
  Phone,
  CheckCircle,
  ArrowRight,
  Truck,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const services = [
  {
    icon: <Home size={32} />,
    title: "Household Moving",
    desc: "Full-service residential moves handled with care from start to finish.",
    href: "/household-moving",
  },
  {
    icon: <Package size={32} />,
    title: "Packing & Unpacking",
    desc: "Professional packing to keep your belongings safe, and careful unpacking as well.",
    href: "/packing",
  },
  {
    icon: <Building2 size={32} />,
    title: "Office Moving",
    desc: "Move your entire office without lifting a finger — minimal downtime guaranteed.",
    href: "/office-moving",
  },
  {
    icon: <Warehouse size={32} />,
    title: "Storage Facility",
    desc: "Secure and flexible storage solutions for short-term and long-term needs.",
    href: "/storage-services",
  },
  {
    icon: <MapPin size={32} />,
    title: "Local Expertise",
    desc: "Smooth and hassle-free moves within your city or neighborhood.",
    href: "/local-moving",
  },
  {
    icon: <Shield size={32} />,
    title: "Secure Shipping",
    desc: "Safe, protected delivery every time — nationwide and international.",
    href: "/nationwide-moves",
  },
];

const stats = [
  { label: "Years of Experience", value: "40+" },
  { label: "Positive Reviews", value: "15k+" },
  { label: "Star Rating", value: "4.9" },
];

const testimonials = [
  {
    name: "Phillip Overeem",
    text: "We employed Moore's for a very important and tricky move, and they were amazing as professionals and as people. They did the job in less time than they estimated and operated in a very careful but efficient manner.",
  },
  {
    name: "Kristi Blevins",
    text: "Moore's Packing & Moving completed a double move for us and did a fantastic job. Both jobs were performed in a timely and professional manner. We highly recommend Moore's Packing & Moving.",
  },
  {
    name: "Vicki Ebisch",
    text: "This company is excellent! They were available when we needed them, polite, professional and gave us great service. All my things were carefully handled and treated with care!",
  },
  {
    name: "Joseph Haymes",
    text: "Moore's packing and moving is the best around. They work hard, fast and together. They are extremely careful with everyone's belongings.",
  },
  {
    name: "Sally Watson",
    text: "Solid guys... Very professional, clean, organized and on time. I'd recommend Moores packing and moving services for all your moving and packing needs.",
  },
  {
    name: "Samuel Cowherd",
    text: "An absolutely phenomenal company! We could not be more pleased with the professionalism and quality of work. Highly recommend!",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Packing and Loading",
    desc: "We carefully collect your belongings and pack them with complete attention to detail.",
  },
  {
    step: "02",
    title: "Transportation and Storage",
    desc: "Your items are securely shipped using trusted carriers with real-time tracking.",
  },
  {
    step: "03",
    title: "Delivery and Unpacking",
    desc: "We deliver your belongings safely and right on time, then unpack everything.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* HERO SECTION */}
      <section
        className="relative min-h-[580px] flex items-center"
        style={{
          background: "linear-gradient(135deg, #1b2a4a 0%, #2d4a7a 60%, #1b2a4a 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80"
            alt="Moving truck"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                Trusted Local Movers For{" "}
                <span className="text-yellow-400">40+ Years</span>
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Reliable relocation solutions for your home or business
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact-us"
                  style={{ backgroundColor: "#32373c" }}
                  className="text-white px-8 py-4 rounded font-bold text-lg hover:opacity-90 transition-opacity"
                >
                  Get A Quote
                </Link>
                <Link
                  href="/contact-us"
                  className="bg-white text-blue-900 px-8 py-4 rounded font-bold text-lg hover:bg-blue-50 transition-colors"
                >
                  Get Started
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST STATS BAR */}
      <section style={{ backgroundColor: "#32373c" }} className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center justify-center gap-4 py-3">
                <div className="text-yellow-400 text-3xl font-extrabold">{stat.value}</div>
                <div className="text-white text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Moving Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From local household moves to nationwide and international relocations, we handle every detail with care and professionalism.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((svc) => (
              <motion.div key={svc.title} variants={fadeUp}>
                <Link
                  href={svc.href}
                  className="block bg-white rounded-xl p-6 shadow hover:shadow-lg hover:-translate-y-1 transition-all group"
                >
                  <div
                    style={{ color: "#1b2a4a" }}
                    className="mb-4 group-hover:scale-110 transition-transform inline-block"
                  >
                    {svc.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{svc.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{svc.desc}</p>
                  <div style={{ color: "#1b2a4a" }} className="flex items-center gap-1 text-sm font-semibold mt-4">
                    Learn More <ArrowRight size={14} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CARGO SOLUTIONS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                  alt="Professional movers packing boxes"
                  width={800}
                  height={500}
                  className="w-full h-80 object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Cargo Solutions
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                At Moore&apos;s Packing and Moving, we specialize in providing efficient cargo solutions tailored to your shipping needs. Whether you&apos;re transporting small packages or large freight, our expert team ensures safe, timely, and cost-effective cargo handling from start to finish.
              </p>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Best Shipping &amp; Types of Freight
              </h3>
              <p className="text-gray-600 mb-6">
                Fast, reliable shipping for all freight types — air, sea, and ground. We handle everything from fragile antiques to heavy equipment with equal care.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Air Freight", "Sea Freight", "Ground Transport", "Local Delivery"].map((item) => (
                  <span
                    key={item}
                    style={{ backgroundColor: "#1b2a4a" }}
                    className="text-white text-sm px-4 py-2 rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3-STEP PROCESS */}
      <section style={{ backgroundColor: "#f8f9fa" }} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-gray-600">Simple, transparent process — no surprises.</p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {processSteps.map((step) => (
              <motion.div
                key={step.step}
                variants={fadeUp}
                className="bg-white rounded-xl p-8 shadow text-center"
              >
                <div
                  style={{ backgroundColor: "#1b2a4a" }}
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl font-extrabold mx-auto mb-5"
                >
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Your Trusted Moving Partner for Over 40 Years
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                For over 40 years, Moore&apos;s Packing and Moving has been your trusted partner for reliable, efficient, and affordable shipping and moving services worldwide. With decades of expertise in international shipping, packing, and relocation, we make every move smooth and stress-free.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "State-licensed and fully bonded",
                  "Family-owned and operated",
                  "Military move specialists",
                  "Proud agent for National Van Lines",
                  "Short-term and long-term storage available",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle size={18} style={{ color: "#1b2a4a" }} className="flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/about-us"
                style={{ backgroundColor: "#32373c" }}
                className="inline-flex items-center gap-2 text-white px-6 py-3 rounded font-semibold hover:opacity-90 transition-opacity"
              >
                Learn More <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80"
                  alt="Moore's Moving team"
                  width={800}
                  height={600}
                  className="w-full h-96 object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NATIONAL VAN LINES */}
      <section style={{ backgroundColor: "#1b2a4a" }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-4">
                Proud Agent for National Van Lines
              </h2>
              <p className="text-blue-100 leading-relaxed">
                As a proud agent for National Van Lines, we are equipped to manage both in-county and international relocations with ease. Our expertise extends to providing both short-term and long-term storage solutions. We also specialize in military moves, understanding the unique requirements such relocations demand.
              </p>
            </motion.div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex items-center justify-center"
            >
              <div className="bg-white rounded-xl p-8 shadow-xl max-w-sm w-full text-center">
                <Truck size={48} style={{ color: "#1b2a4a" }} className="mx-auto mb-4" />
                <div className="text-2xl font-extrabold text-gray-900 mb-1">National Van Lines</div>
                <div className="text-gray-600 text-sm">Authorized Agent — Springfield, MO</div>
                <div className="mt-4 flex justify-center gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold" style={{ color: "#1b2a4a" }}>50+</div>
                    <div className="text-xs text-gray-500">States Covered</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold" style={{ color: "#1b2a4a" }}>100+</div>
                    <div className="text-xs text-gray-500">Countries</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <div className="flex items-center justify-center gap-1 text-yellow-500 text-xl mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
            <p className="text-gray-600">
              <strong>4.9 Stars</strong> from 15,000+ reviews
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                className="bg-white rounded-xl p-6 shadow hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-1 text-yellow-400 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div
                    style={{ backgroundColor: "#1b2a4a" }}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <Link
              href="/testimonials"
              style={{ borderColor: "#1b2a4a", color: "#1b2a4a" }}
              className="inline-flex items-center gap-2 border-2 px-6 py-3 rounded font-semibold hover:bg-blue-50 transition-colors"
            >
              More Reviews <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ backgroundColor: "#32373c" }} className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              Ready for a stress-free move? Get your free quote today and let Moore&apos;s Packing and Moving handle the rest!
            </h2>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-8 py-4 rounded font-bold text-lg hover:bg-yellow-300 transition-colors"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Ready to Make Your Move?
              </h2>
              <p className="text-gray-600 mb-6 text-lg">
                Get a fast, no-obligation quote from Springfield&apos;s top-rated movers. Whether it&apos;s residential, office, or specialty moving — we&apos;ve got you covered.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Phone size={18} style={{ color: "#1b2a4a" }} />
                  <a href="tel:4174616108" className="text-gray-700 hover:text-blue-900 font-semibold">
                    (417) 461-6108
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={18} style={{ color: "#1b2a4a" }} className="mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">2215 N Burton Ave, Springfield MO 65803</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={18} style={{ color: "#1b2a4a" }} className="mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">7857 Lawrence 1105 Mt Vernon, MO 65712</span>
                </div>
              </div>

              <div style={{ backgroundColor: "#1b2a4a" }} className="rounded-xl p-6 text-white">
                <div className="text-2xl font-extrabold mb-1">24/7 Support</div>
                <div className="text-blue-200 text-sm">Available around the clock for your questions</div>
                <a
                  href="tel:4174616108"
                  className="inline-flex items-center gap-2 mt-4 bg-yellow-400 text-gray-900 font-bold px-5 py-2.5 rounded hover:bg-yellow-300 transition-colors"
                >
                  <Phone size={16} /> Call Us Now
                </a>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-gray-50 rounded-2xl p-8 shadow"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Get Your Free Quote Today</h3>
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* PHONE STRIP */}
      <section style={{ backgroundColor: "#1b2a4a" }} className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-white text-xl font-bold">
            Have Any Questions? Don&apos;t Waste A Second.{" "}
            <a href="tel:4174616108" className="text-yellow-400 hover:text-yellow-300 underline">
              Call Us Now!! (417) 461-6108
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
