"use client";

import Image from "next/image";
import Link from "next/link";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { galleryDesigns } from "@/versions/v1/constants";
import { cn } from "@/versions/v1/lib/utils";

export default function ImageGallery({ className }: { className?: string }) {
  return (
    <ResponsiveMasonry
      className={cn("w-full", className)}
      columnsCountBreakPoints={{ 350: 1, 750: 2, 1024: 4 }}
    >
      <Masonry gutter="1.5rem">
        {galleryDesigns.map((image) => (
          <Link
            key={image.key}
            href={image.src.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${image.key} design in a new tab`}
            className="group overflow-hidden rounded bg-white p-3 transition-shadow duration-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blues-light focus-visible:ring-offset-2"
          >
            <Image
              src={image.src}
              alt={`${image.key} graphic design`}
              loading="lazy"
              className="h-auto w-full rounded-sm transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>
        ))}
      </Masonry>
    </ResponsiveMasonry>
  );
}
