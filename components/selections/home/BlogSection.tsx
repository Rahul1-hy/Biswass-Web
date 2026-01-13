"use client";

import BlogCard from "@/components/selections/common/BlogCard";
import SectionHeader from "../common/SectionHeader";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const blogs = [
  {
    image: "/img/blog/blog1.png",
    title:
      "Real Problems Indian Businesses Face Online — And How Simple Tech Can Fix Them",
    author: "Gautam Dwivedi",
    date: "Feb 25, 24",
    href: "https://classictenders.com/blogs/how-msmes-can-maximize-benefits-through-gem-in-2026",
  },
  {
    image: "/img/blog/blog2.png",
    title:
      "Behind the Scenes: How We Build a Website From Scratch (Step-by-Step Story)",
    author: "Rahul Kumar",
    date: "Feb 25, 24",
    href: "/blog/how-we-build-websites",
  },
  {
    image: "/img/blog/blog3.png",
    title:
      "How Small Businesses Are Using AI Daily Without Even Realising It",
    author: "Shanti Rawat",
    date: "Feb 25, 24",
    href: "/blog/small-business-ai",
  },
];

export default function BlogSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* HEADING */}
        <SectionHeader
        badge="Blog & Tech Trends" 
        title="Stay updated with key tech trends and insights."/>
        

        {/* GRID */}
        <div className="grid gap-8 md:grid-cols-3">
          {blogs.map((blog, index) => (
            <BlogCard key={index} {...blog} />
          ))}
        </div>

      </div>
    </section>
  );
}
