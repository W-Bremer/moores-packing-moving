import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Testimonials | Moore's Packing & Moving",
  description:
    "Read what our customers say about Moore's Packing & Moving. 4.9 stars from 15,000+ reviews. Springfield's most trusted movers.",
};

const testimonials = [
  {
    name: "Phillip Overeem",
    text: "We employed Moore's for very important and tricky move, and they were amazing as professionals and as people. They did the job in less time than they estimated, adjusted their travel time when it was less than estimated, operated in a very careful but efficient manner, and were just outstanding people interacting with my family and me. Their price was very reasonable, as well! Highly recommended, and several friends who were with us made plans to hire them in the future just from watching them.",
  },
  {
    name: "Kristi Blevins",
    text: "Moore's Packing & Moving completed a double move for us & did a fantastic job. They packed & moved us in a split move from our home in Mt Vernon, MO to a rental in Springfield, Mo and a storage facility in Republic, Mo while our new home was being built. Then they came back 10 months later & moved us again from the rental & storage facility to our new home. Both jobs were performed in a timely & professional manner. We highly recommend Moore's Packing & Moving if you want your move done right.",
  },
  {
    name: "Vicki Ebisch",
    text: "This company is excellent! They were available when we needed them, polite, professional and gave us great service. All my things were carefully handled and treated with care! I highly recommend them!!!!!",
  },
  {
    name: "Joseph Haymes",
    text: "Moore's packing and moving is the best around. They work hard, fast and together. They are extremely careful with everyone's belongings...",
  },
  {
    name: "Sally Watson",
    text: "Solid guys...Very professional, clean, organized and on time...I'd recommend Moores packing and moving services for all your moving and packing needs.",
  },
  {
    name: "Samuel Cowherd",
    text: "An absolutely phenomenal company!...we could not be more pleased with the professionalism and quality of work. Highly recommend!",
  },
  {
    name: "Darryl Lay",
    text: "I highly recommend this moving company...They are punctual, professional and polite. Try 'em!!",
  },
  {
    name: "John Bussone",
    text: "Very careful and individually blanket wrapped each furniture piece.",
  },
  {
    name: "Kristi Cribbs",
    text: "They arrived on time, were very careful with my items and had an awesome attitude!! They made the whole process wonderful!!",
  },
  {
    name: "Mur Mur",
    text: "Great group of people, owners go above and beyond to make sure everything is done correctly, would highly recommend this company...",
  },
  {
    name: "Lauri Ward",
    text: "They are fair and honest company. And you can trust them to take care of your property as if it were their own.",
  },
  {
    name: "Gary Lutes",
    text: "This company will not only meet your household and office moving needs; they will exceed your expectations...high quality, friendly, and expedient moving services...",
  },
  {
    name: "Kelley Beckner",
    text: "Trustworthy, dependent, reliable...no one does it better, faster, just an overall excellent company. Would recommend again, and again.",
  },
  {
    name: "Bryan Cook",
    text: "You can trust this company, full of integrity and honesty...Will do what they say and say what they will do.",
  },
];

export default function TestimonialsPage() {
  return (
    <div>
      {/* Hero */}
      <section
        style={{ background: "linear-gradient(135deg, #1b2a4a 0%, #2d4a7a 100%)" }}
        className="py-20 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Customer Testimonials</h1>
          <div className="flex items-center justify-center gap-1 text-yellow-400 mb-3">
            {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
          </div>
          <p className="text-xl text-blue-100">4.9 Stars from 15,000+ reviews</p>
          <nav className="mt-4 text-blue-300 text-sm">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/about-us" className="hover:text-white">About Us</Link>
            <span className="mx-2">›</span>
            <span className="text-white">Testimonials</span>
          </nav>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-xl p-6 shadow hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-1 text-yellow-400 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-5 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3 border-t pt-4">
                  <div
                    style={{ backgroundColor: "#1b2a4a" }}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0"
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div className="font-semibold text-gray-900">{t.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#1b2a4a" }} className="py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Join Our Happy Customers?</h2>
          <p className="text-blue-100 mb-6">Get your free moving quote today.</p>
          <Link
            href="/contact-us"
            className="inline-block bg-yellow-400 text-gray-900 font-bold px-8 py-4 rounded hover:bg-yellow-300 transition-colors"
          >
            Get A Free Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
