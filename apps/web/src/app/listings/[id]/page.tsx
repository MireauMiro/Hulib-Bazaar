"use client";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { use, useState, useEffect, useCallback } from "react";
import { MOCK_LISTINGS, CONDITION_LABELS } from "@/lib/mock-data";
import { ListingCard } from "@/components/app/ListingCard";
import { HulibButton } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

// ─── Placeholder map ──────────────────────────────────────────────────────────

function PlaceholderMap({ label, className = "rounded-xl" }: { label: string; className?: string }) {
  return (
    <div className={`relative w-full aspect-[16/7] overflow-hidden bg-[#e8ead8] ${className}`}>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 175" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="175" fill="#e8ead8" />
        {[0,1,2,3,4,5].map(col =>
          [0,1,2,3].map(row => (
            <rect key={`${col}-${row}`} x={col*68+6} y={row*45+6} width={56} height={33} rx="3" fill="#f0f0e8" opacity="0.7" />
          ))
        )}
        <rect x="0" y="44" width="400" height="8" fill="#fff" opacity="0.9" />
        <rect x="0" y="88" width="400" height="6" fill="#fff" opacity="0.9" />
        <rect x="0" y="132" width="400" height="8" fill="#fff" opacity="0.9" />
        <rect x="66" y="0" width="8" height="175" fill="#fff" opacity="0.9" />
        <rect x="132" y="0" width="6" height="175" fill="#fff" opacity="0.9" />
        <rect x="198" y="0" width="8" height="175" fill="#fff" opacity="0.9" />
        <rect x="264" y="0" width="6" height="175" fill="#fff" opacity="0.9" />
        <rect x="330" y="0" width="8" height="175" fill="#fff" opacity="0.9" />
        <rect x="140" y="50" width="50" height="32" rx="4" fill="#c8dba8" opacity="0.8" />
        <circle cx="200" cy="88" r="16" fill="#9900ff" opacity="0.15" />
        <circle cx="200" cy="84" r="8" fill="#9900ff" />
        <path d="M200 92 L196 100 L200 98 L204 100 Z" fill="#9900ff" />
        <circle cx="200" cy="84" r="3" fill="white" />
      </svg>
      <div className="absolute bottom-3 left-3">
        <p className="text-[10px] text-[#888] bg-white/80 backdrop-blur-sm px-2 py-1 rounded-md">Approximate location</p>
      </div>
    </div>
  );
}

// ─── Shared overlay backdrop ──────────────────────────────────────────────────

function Overlay({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      {children}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 transition-colors text-white font-bold text-lg"
        aria-label="Close"
      >
        ✕
      </button>
    </div>
  );
}

// ─── Image lightbox ───────────────────────────────────────────────────────────

function Lightbox({ photos, initialIndex, onClose }: { photos: string[]; initialIndex: number; onClose: () => void }) {
  const [current, setCurrent] = useState(initialIndex);
  const prev = useCallback(() => setCurrent((i) => (i - 1 + photos.length) % photos.length), [photos.length]);
  const next = useCallback(() => setCurrent((i) => (i + 1) % photos.length), [photos.length]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [prev, next]);

  return (
    <Overlay onClose={onClose}>
      <div className="flex items-center justify-center w-full max-w-4xl mx-4 max-h-[80vh]" onClick={(e) => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photos[current]} alt={`Photo ${current + 1}`} className="max-w-full max-h-[80vh] object-contain rounded-2xl" />
      </div>

      <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs font-bold px-3 py-1.5 rounded-full pointer-events-none">
        {current + 1} / {photos.length}
      </div>

      {photos.length > 1 && (
        <>
          <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 transition-colors text-white font-bold text-xl" aria-label="Previous">‹</button>
          <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 transition-colors text-white font-bold text-xl" aria-label="Next">›</button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2" onClick={(e) => e.stopPropagation()}>
            {photos.map((src, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`relative w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${i === current ? "border-white opacity-100" : "border-white/30 opacity-50 hover:opacity-80"}`}>
                <Image src={src} alt="" fill className="object-cover" sizes="48px" />
              </button>
            ))}
          </div>
        </>
      )}
    </Overlay>
  );
}

// ─── Map modal ────────────────────────────────────────────────────────────────

function MapModal({ label, onClose }: { label: string; onClose: () => void }) {
  return (
    <Overlay onClose={onClose}>
      <div className="w-full max-w-2xl mx-4 rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <PlaceholderMap label={label} className="rounded-t-2xl" />
        <div className="bg-white px-5 py-4">
          <p className="font-black text-[#333] text-base">📍 {label}</p>
          <p className="text-xs text-[#888] mt-0.5">Approximate location only. Exact address is shared by the seller in the message thread.</p>
        </div>
      </div>
    </Overlay>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ListingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const listing = MOCK_LISTINGS.find((l) => l.id === id);
  if (!listing) notFound();

  const { seller } = listing;
  const photos = listing.photos;
  const [activePhoto, setActivePhoto] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);

  const sellerListings = MOCK_LISTINGS.filter(
    (l) => l.seller.id === seller.id && l.id !== id
  ).slice(0, 2);

  const relatedListings = MOCK_LISTINGS.filter(
    (l) => l.category === listing.category && l.id !== id && l.seller.id !== seller.id
  ).slice(0, 2);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <nav className="flex items-center gap-1.5 text-sm text-[#bbb] mb-8">
        <Link href="/listings" className="hover:text-[#9900ff] transition-colors font-medium no-underline">Listings</Link>
        <span>/</span>
        <span className="text-[#555] font-medium truncate max-w-xs">{listing.title}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Left: details */}
        <div className="flex flex-col gap-5 order-2 md:order-1">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-[#bbb] mb-1">{listing.category}</p>
            <h1 className="text-3xl font-black text-[#333] leading-tight">{listing.title}</h1>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-4xl font-black text-[#333]">${listing.price.toLocaleString()}</span>
            <div className="flex gap-2 flex-wrap">
              {listing.negotiable && <Badge variant="outline">OBO</Badge>}
              <Badge variant="outline">{CONDITION_LABELS[listing.condition]}</Badge>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#555]">{listing.description}</p>

          {/* Location tag — under description */}
          <button
            onClick={() => setMapOpen(true)}
            className="flex items-center gap-2.5 self-start group"
          >
            <div className="w-8 h-8 rounded-full bg-[#9900ff]/10 border-2 border-[#9900ff]/20 flex items-center justify-center shrink-0 group-hover:bg-[#9900ff]/20 transition-colors">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="6" r="2.5" fill="#9900ff" />
                <path d="M7 1C4.24 1 2 3.24 2 6c0 3.5 5 8 5 8s5-4.5 5-8c0-2.76-2.24-5-5-5z" stroke="#9900ff" strokeWidth="1.5" fill="none" />
              </svg>
            </div>
            <span className="text-sm font-bold text-[#555] group-hover:text-[#9900ff] transition-colors underline-offset-2 group-hover:underline">
              {listing.pickupLabel}
            </span>
          </button>

          <Separator className="bg-[#ccc]" />

          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback>{seller.displayName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-black text-sm text-[#333]">{seller.displayName}</p>
              <p className="text-xs text-[#888]">★ {seller.ratingAvg.toFixed(1)} | {seller.ratingCount} reviews | member since {seller.memberSince.split("-")[0]}</p>
            </div>
          </div>

          <div className="flex gap-3 items-center">
            <HulibButton color="purple" size="lg">Message seller</HulibButton>
            <HulibButton color="black" variant="outline" size="lg">Save item</HulibButton>
          </div>

          <p className="text-xs text-[#888] mt-4">Cash or Venmo on pickup. Never wire money to strangers.</p>
        </div>

        {/* Right: photos */}
        <div className="flex flex-col gap-3 order-1 md:order-2">
          {/* Main photo — 3D border */}
          <div
            className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border-4 border-black shadow-[0_12px_0_0_#000] cursor-zoom-in mb-3"
            onClick={() => setLightboxOpen(true)}
          >
            {photos[activePhoto] ? (
              <Image src={photos[activePhoto]} alt={listing.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" priority />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#f5f5f5] text-[#bbb] text-sm">No photo</div>
            )}
            {photos.length > 1 && (
              <span className="absolute top-3 right-3 bg-black/50 text-white text-xs font-bold px-2 py-1 rounded-lg pointer-events-none">
                {activePhoto + 1} / {photos.length}
              </span>
            )}
            <div className="absolute inset-0 hover:bg-black/5 transition-colors" />
          </div>

          {/* Thumbnails — selected gets border, unselected bare */}
          {photos.length > 1 && (
            <div className="flex gap-2 mt-1">
              {photos.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActivePhoto(i)}
                  className={`relative aspect-square w-16 shrink-0 rounded-lg overflow-hidden transition-all ${
                    i === activePhoto
                      ? "border-3 border-black shadow-[0_3px_0_0_#000]"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={src} alt={`Photo ${i + 1}`} fill className="object-cover" sizes="64px" />
                </button>
              ))}
            </div>
          )}
        </div>

      </div>

      {lightboxOpen && <Lightbox photos={photos} initialIndex={activePhoto} onClose={() => setLightboxOpen(false)} />}
      {mapOpen && <MapModal label={listing.pickupLabel} onClose={() => setMapOpen(false)} />}

      {/* Separator + related sections */}
      {true && (
        <>
          {/* Significant separator */}
          <div className="mt-28 mb-12 flex items-center gap-6">
            <div className="flex-1 h-[2px] bg-[#ccc] rounded-full" />
            <span className="text-xs font-black uppercase tracking-[0.2em] text-[#888] shrink-0" style={{ fontFamily: "Public Sans" }}>
              Keep exploring
            </span>
            <div className="flex-1 h-[2px] bg-[#ccc] rounded-full" />
          </div>

          <div className="grid grid-cols-2 gap-10">
            <section>
              <h2 className="text-lg font-black text-[#333] mb-5" style={{ fontFamily: "Public Sans" }}>
                Other listings from {seller.displayName}
              </h2>
              {sellerListings.length > 0 ? (
                <div className="grid grid-cols-2 gap-5 pb-3">
                  {sellerListings.map((l) => <ListingCard key={l.id} listing={l} />)}
                </div>
              ) : (
                <p className="text-sm text-[#bbb] font-medium" style={{ fontFamily: "Public Sans" }}>
                  No other listings from this seller.
                </p>
              )}
            </section>

            <section>
              <h2 className="text-lg font-black text-[#333] mb-5" style={{ fontFamily: "Public Sans" }}>
                Related listings
              </h2>
              {relatedListings.length > 0 ? (
                <div className="grid grid-cols-2 gap-5 pb-3">
                  {relatedListings.map((l) => <ListingCard key={l.id} listing={l} />)}
                </div>
              ) : (
                <p className="text-sm text-[#bbb] font-medium" style={{ fontFamily: "Public Sans" }}>
                  No related listings right now.
                </p>
              )}
            </section>
          </div>
        </>
      )}
    </div>
  );
}
