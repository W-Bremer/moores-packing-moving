import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://moorespackingandmoving.com";
  const routes = [
    "",
    "/about-us",
    "/contact-us",
    "/testimonials",
    "/locations",
    "/careers",
    "/blogs",
    "/household-moving",
    "/packing",
    "/office-moving",
    "/storage-services",
    "/local-moving",
    "/nationwide-moves",
    "/international-moving",
    "/10-essential-packing-tips-for-a-stress-free-move",
    "/5-common-mistakes-to-avoid-during-your-move",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
