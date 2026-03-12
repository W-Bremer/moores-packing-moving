import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "10 Essential Packing Tips for a Stress-Free Move | Moore's Packing & Moving",
  description:
    "Expert packing tips from Springfield's most trusted movers. Learn how to pack efficiently and protect your belongings during your next move.",
};

const tips = [
  {
    num: "01",
    title: "Start Early",
    desc: "Begin packing non-essential items at least 4-6 weeks before your move date. The earlier you start, the less stressed you'll be.",
  },
  {
    num: "02",
    title: "Declutter First",
    desc: "Before packing a single box, go through every room and decide what to keep, donate, or discard. Moving is the perfect time to downsize.",
  },
  {
    num: "03",
    title: "Use Quality Packing Materials",
    desc: "Invest in sturdy boxes, packing tape, bubble wrap, and packing paper. Skimping on materials can result in damaged belongings.",
  },
  {
    num: "04",
    title: "Label Every Box",
    desc: "Write the contents and destination room on every box. This saves enormous time when unpacking and helps movers place boxes correctly.",
  },
  {
    num: "05",
    title: "Pack Heavy Items in Small Boxes",
    desc: "Books, tools, and heavy appliances should go in small boxes. Large boxes should hold lighter items like pillows and linens.",
  },
  {
    num: "06",
    title: "Wrap Fragile Items Individually",
    desc: "Every glass, plate, and fragile item deserves its own wrap. Use bubble wrap or packing paper and fill empty space in boxes with padding.",
  },
  {
    num: "07",
    title: "Pack Room by Room",
    desc: "Complete one room before moving to the next. This keeps similar items together and makes unpacking much more organized.",
  },
  {
    num: "08",
    title: "Create an Essentials Box",
    desc: "Pack a separate box with everything you'll need on moving day and the first night: toiletries, phone chargers, a change of clothes, and snacks.",
  },
  {
    num: "09",
    title: "Photograph Electronics Before Unplugging",
    desc: "Take photos of how cords are connected to your electronics before disassembling. This makes reassembly much easier.",
  },
  {
    num: "10",
    title: "Don't Leave Empty Space in Boxes",
    desc: "Fill gaps in boxes with towels, t-shirts, or packing paper to prevent items from shifting during transport.",
  },
];

export default function PackingTipsBlogPost() {
  return (
    <div>
      <section
        style={{ background: "linear-gradient(135deg, #1b2a4a 0%, #2d4a7a 100%)" }}
        className="py-20 text-white"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-blue-300 text-sm mb-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/blogs" className="hover:text-white">Blogs</Link>
            <span className="mx-2">›</span>
            <span className="text-white">10 Essential Packing Tips</span>
          </nav>
          <div className="flex items-center gap-2 text-blue-300 text-sm mb-4">
            <Calendar size={14} />
            August 5, 2025
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            10 Essential Packing Tips for a Stress-Free Move
          </h1>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden shadow-xl mb-12">
            <Image
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=80"
              alt="Professional packing tips"
              width={1200}
              height={600}
              className="w-full h-72 sm:h-96 object-cover"
            />
          </div>

          <div className="prose max-w-none">
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Moving doesn&apos;t have to be overwhelming. With the right packing strategy, you can protect your belongings and make unpacking a breeze. Here are our top 10 packing tips from the experts at Moore&apos;s Packing &amp; Moving — gathered from 40+ years of helping Springfield families move.
            </p>

            <div className="space-y-8">
              {tips.map((tip) => (
                <div key={tip.num} className="flex gap-5 p-6 bg-gray-50 rounded-xl">
                  <div
                    style={{ backgroundColor: "#1b2a4a" }}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-extrabold text-sm flex-shrink-0"
                  >
                    {tip.num}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{tip.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 rounded-xl" style={{ backgroundColor: "#1b2a4a" }}>
              <h3 className="text-xl font-bold text-white mb-3">Need Help Packing?</h3>
              <p className="text-blue-100 mb-4">
                Let the professionals at Moore&apos;s Packing &amp; Moving handle the hard work. We offer full packing and unpacking services for homes and offices across Springfield.
              </p>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 font-bold px-6 py-3 rounded hover:bg-yellow-300 transition-colors"
              >
                Get A Free Packing Quote <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t flex items-center justify-between">
            <Link href="/blogs" className="flex items-center gap-2 text-gray-600 hover:text-blue-700">
              <ArrowLeft size={16} /> Back to Blog
            </Link>
            <Link
              href="/5-common-mistakes-to-avoid-during-your-move"
              style={{ color: "#1b2a4a" }}
              className="flex items-center gap-2 font-semibold hover:opacity-80"
            >
              Next Post <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
