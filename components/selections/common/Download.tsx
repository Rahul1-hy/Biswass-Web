"use client";
import { Button } from "@/components/ui/button";

interface ZipDownloadButtonProps {
  href: string;        // /files/report.zip OR full URL
  label?: string;      // button text
  fileName?: string;   // optional custom name
}

export default function ZipDownloadButton({
  href,
  label = "Download ZIP",
  fileName,
}: ZipDownloadButtonProps) {
  return (
    <Button asChild size="sm" variant="outline"
    className="text-center items-center">
      <a href={href} download={fileName}>
        {label}
      </a>
    </Button>
  );
}
