import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "5 Common Mistakes to Avoid During Your Move | Moore's Packing & Moving",
  description:
    "Avoid these 5 common moving mistakes. Expert advice from Moore's Packing & Moving — Springfield's trusted movers for 40+ years.",
};

const mistakes = [
  {
    num: "01",
    title: "Not Planning Far Enough Ahead",
    desc: "Many people underestimate how much time moving takes. Start planning at least 8 weeks before your move date. Book your movers early — especially if moving in summer, which is peak season.",
  },
  {
    num: "02",
    title: "Trying to Do Everything Yourself",
    desc: "DIY moves often cost more in time, energy, and damaged items than hiring professionals. Factor in truck rental, fuel, equipment, and the physical toll on you and your helpers.",
  },
  {
    num: "03",
    title: "Not Labeling Boxes Properly",
    desc: "Unlabeled boxes lead to hours of confusion when unpacking. Label every box with the room it belongs in and a brief description of contents. 'Kitchen — pots and pans' is far better than just 'Kitchen.'",
  },
  {
    num: "04",
    title: "Forgetting to Update Your Address",
    desc: "Before you move, update your address with the post office, bank, employer, insurance providers, subscriptions, and any other important accounts. Do this at least 2 weeks before your move.",
  },
  {
    num: "05",
    title: "Neglecting to Protect Valuables",
    desc: "Items like jewelry, important documents, and irreplaceable heirlooms should travel with you personally — not in the moving truck. Keep a bag of essentials and valuables in your personal vehicle.",
  },
];

export default function MistakesBlogPost() {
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
            <span className="text-white">5 Common Moving Mistakes</span>
          </nav>
          <div className="flex items-center gap-2 text-blue-300 text-sm mb-4">
            <Calendar size={14} />
            July 10, 2025
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            5 Common Mistakes to Avoid During Your Move
          </h1>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden shadow-xl mb-12">
            <Image
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80"
              alt="Moving truck on the road"
              width={1200}
              height={600}
              className="w-full h-72 sm:h-96 object-cover"
            />
          </div>

          <div>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Even the most organized movers make mistakes. After 40+ years of helping Springfield families relocate, the team at Moore&apos;s Packing &amp; Moving has seen it all. Here are the five most common moving pitfalls — and how to avoid them.
            </p>

            <div className="space-y-8">
              {mistakes.map((m) => (
                <div key={m.num} className="flex gap-5 p-6 bg-gray-50 rounded-xl">
                  <div
                    style={{ backgroundColor: "#1b2a4a" }}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-extrabold text-sm flex-shrink-0"
                  >
                    {m.num}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{m.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 rounded-xl" style={{ backgroundColor: "#1b2a4a" }}>
              <h3 className="text-xl font-bold text-white mb-3">Let the Experts Handle Your Move</h3>
              <p className="text-blue-100 mb-4">
                Avoid the stress and hassle by trusting Springfield&apos;s most experienced moving team. Get a free, no-obligation quote from Moore&apos;s Packing &amp; Moving today.
              </p>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 font-bold px-6 py-3 rounded hover:bg-yellow-300 transition-colors"
              >
                Get A Free Quote <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t flex items-center justify-between">
            <Link
              href="/10-essential-packing-tips-for-a-stress-free-move"
              style={{ color: "#1b2a4a" }}
              className="flex items-center gap-2 font-semibold hover:opacity-80"
            >
              <ArrowLeft size={16} /> Previous Post
            </Link>
            <Link href="/blogs" className="flex items-center gap-2 text-gray-600 hover:text-blue-700">
              Back to Blog <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
