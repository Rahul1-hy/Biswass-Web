"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Calendar } from "lucide-react";
import Link from "next/link";

interface BlogCardProps {
  image: string;
  title: string;
  author: string;
  date: string;
  href: string;
}

export default function BlogCard({
  image,
  title,
  author,
  date,
  href,
}: BlogCardProps) {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg pt-0 pb-0">
      {/* IMAGE */}
      <img
        src={image}
        alt={title}
        className="h-52 w-full object-cover"
      />

      <CardContent className="p-5 flex flex-col h-full">
        {/* META */}
        <div className="mb-3 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <User size={14} /> {author}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={14} /> {date}
          </span>
        </div>

        {/* TITLE */}
        <h3 className="mb-4 text-sm font-semibold leading-snug text-foreground">
          {title}
        </h3>

        {/* CTA */}
        <Link href={href} className="mt-auto">
          <Button
            variant="outline"
            size="sm"
            className="
              transition-colors
              hover:bg-primary
              hover:text-primary-foreground
              hover:border-primary
            "
          >
            Learn More
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
