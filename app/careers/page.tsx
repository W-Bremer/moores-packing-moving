import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Clock, Users } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Careers | Moore's Packing & Moving Springfield MO",
  description:
    "Join the Moore's Packing & Moving team. We're hiring dispatchers, movers/packers, drivers, sales reps, and seasonal movers in Springfield, MO.",
};

const jobs = [
  {
    title: "Dispatcher",
    type: "Full Time",
    location: "Springfield, MO, USA",
    desc: "Coordinate and dispatch our moving crews efficiently. Strong communication and organizational skills required.",
  },
  {
    title: "Movers/Packers",
    type: "Full Time",
    location: "Springfield, MO, USA",
    desc: "Join our moving crew and help families and businesses relocate safely. Physical work, great team environment.",
  },
  {
    title: "Commercial Drivers",
    type: "Full Time",
    location: "Springfield, MO, USA",
    desc: "CDL required. Drive our moving trucks locally and on long-distance routes across Missouri and beyond.",
  },
  {
    title: "Sales Representatives",
    type: "Full Time",
    location: "Springfield, MO, USA",
    desc: "Generate new business and build client relationships. Commission-based with a competitive base salary.",
  },
  {
    title: "Seasonal Movers",
    type: "Seasonal",
    location: "Springfield, MO, USA",
    desc: "Help during our busy season. Great opportunity for extra income with a flexible schedule.",
  },
];

export default function CareersPage() {
  return (
    <div>
      <section
        style={{ background: "linear-gradient(135deg, #1b2a4a 0%, #2d4a7a 100%)" }}
        className="py-20 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Career List</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Become a Part of Our Big Family
          </p>
          <nav className="mt-4 text-blue-300 text-sm">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-white">Careers</span>
          </nav>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Join Our Team</h2>
            <p className="text-gray-600 leading-relaxed">
              If you are ready and interested in joining our team, then send your application to the head office of Moore&apos;s. We offer competitive pay, great benefits, and a supportive family-friendly environment.
            </p>
          </div>

          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.title} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow bg-white">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{job.desc}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock size={14} style={{ color: "#1b2a4a" }} />
                        {job.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={14} style={{ color: "#1b2a4a" }} />
                        {job.location}
                      </span>
                    </div>
                  </div>
                  <a
                    href="#apply"
                    style={{ backgroundColor: "#32373c" }}
                    className="text-white px-6 py-2.5 rounded font-semibold hover:opacity-90 transition-opacity text-sm whitespace-nowrap"
                  >
                    Apply Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="py-20 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <Users size={48} style={{ color: "#1b2a4a" }} className="mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Send Your Application</h2>
            <p className="text-gray-600">
              Tell us about yourself and the position you&apos;re interested in. We review all applications and will be in touch.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
