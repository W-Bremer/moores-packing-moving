import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Moving Tips & Resources | Moore's Packing & Moving Blog",
  description:
    "Moving tips, packing guides, and expert advice from the team at Moore's Packing & Moving in Springfield, MO.",
};

const posts = [
  {
    title: "10 Essential Packing Tips for a Stress-Free Move",
    date: "August 5, 2025",
    excerpt:
      "Moving doesn't have to be overwhelming. With the right packing strategy, you can protect your belongings and make unpacking a breeze. Here are our top 10 packing tips from the experts at Moore's.",
    href: "/10-essential-packing-tips-for-a-stress-free-move",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80",
  },
  {
    title: "5 Common Mistakes to Avoid During Your Move",
    date: "July 10, 2025",
    excerpt:
      "Even the most organized movers make mistakes. Learn the five most common moving pitfalls and how to avoid them to ensure a smooth, stress-free relocation.",
    href: "/5-common-mistakes-to-avoid-during-your-move",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
];

export default function BlogsPage() {
  return (
    <div>
      <section
        style={{ background: "linear-gradient(135deg, #1b2a4a 0%, #2d4a7a 100%)" }}
        className="py-20 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Moving Tips & Resources</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Expert advice from Springfield&apos;s most trusted movers
          </p>
          <nav className="mt-4 text-blue-300 text-sm">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-white">Blogs</span>
          </nav>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post) => (
              <Link
                key={post.title}
                href={post.href}
                className="bg-white rounded-2xl shadow overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all group"
              >
                <div className="overflow-hidden h-48">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={600}
                    height={300}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                    <Calendar size={14} />
                    {post.date}
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                  <div
                    style={{ color: "#1b2a4a" }}
                    className="flex items-center gap-2 text-sm font-semibold"
                  >
                    Read More <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
