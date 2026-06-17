"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { type Listing } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

type Props = { listing: Listing };

const SHADOW_REST    = 18;
const SHADOW_PRESSED = 3;
const PRESS_OFFSET   = SHADOW_REST - SHADOW_PRESSED; // 15px

export function ListingCard({ listing }: Props) {
  const [hovered, setHovered] = useState(false);
  const photo = listing.photos[0];

  const transition = hovered
    ? "box-shadow 250ms ease-out, transform 250ms ease-out"
    : "box-shadow 250ms ease-in,  transform 250ms ease-in";

  return (
    // pb reserves layout space for the max shadow so the bottom never shifts
    <Link href={`/listings/${listing.id}`} className="no-underline flex flex-col pb-[18px]">

      {/* Gradient border wrapper — 4px padding = border thickness */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "relative",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          borderRadius: "12px",
          padding: "4px",
          background: "linear-gradient(to top, #6a00b1, #cc44ff)",
          boxShadow: `0 ${hovered ? SHADOW_PRESSED : SHADOW_REST}px 0 0 ${hovered ? "#6a00b1" : "#000"}`,
          transform: `translateY(${hovered ? PRESS_OFFSET : 0}px)`,
          transition,
        }}
      >
        {/* Dark overlay — fades out on hover to reveal the gradient border */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "12px",
            background: "#000",
            opacity: hovered ? 0 : 1,
            transition: "opacity 200ms ease",
            pointerEvents: "none",
          }}
        />

        {/* Card face */}
        <div
          className="relative flex-1 flex flex-col bg-white overflow-hidden"
          style={{ borderRadius: "8px" }}
        >
          {/* Photo */}
          <div className="relative h-[180px] bg-[#f5f5f5] shrink-0">
            {photo ? (
              <Image
                src={photo}
                alt={listing.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#bbb] text-sm">
                No photo
              </div>
            )}
          </div>

          {/* Content */}
          <div
            className="flex-1 flex flex-col gap-2 p-4"
            style={{
              borderTop: `4px solid ${hovered ? "#9900ff" : "#000"}`,
              transition: "border-color 200ms ease",
            }}
          >
            <p className="font-black text-[#333] text-base leading-snug line-clamp-2">
              {listing.title}
            </p>
            <div className="flex items-center gap-2">
              <span className="font-black text-lg text-[#333]">
                ${listing.price.toLocaleString()}
              </span>
              {listing.negotiable && <Badge variant="outline">OBO</Badge>}
            </div>
            <p className="text-xs text-[#888] font-medium mt-auto pt-2">
              📍 {listing.pickupLabel}
            </p>
          </div>
        </div>
      </div>

    </Link>
  );
}
