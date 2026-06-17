"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect, Suspense } from "react";
import React from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { CATEGORY_NAV } from "@/components/app/CategoryNav";
import { SlidersHorizontal, X } from "lucide-react";
import { MOCK_LISTINGS, CATEGORIES, CONDITION_LABELS, type Listing } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { ListingCard } from "@/components/app/ListingCard";
import { MultiCombobox } from "@/components/ui/combobox";
import { HulibButton } from "@/components/ui/button";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter,
} from "@/components/ui/sheet";
import {
  Select, SelectTrigger, SelectContent, SelectItem, SelectValue,
} from "@/components/ui/select";

// ─── Types ────────────────────────────────────────────────────────────────────

type Filters = {
  categories: string[];
  conditions: string[];
  minPrice: string;
  maxPrice: string;
  zip: string;
  distance: string;
  thisWeek: boolean;
  priceReduced: boolean;
  sellerRating: string;
};

const DEFAULT_FILTERS: Filters = {
  categories: [],
  conditions: [],
  minPrice: "",
  maxPrice: "",
  zip: "97224",
  distance: "",
  thisWeek: false,
  priceReduced: false,
  sellerRating: "",
};

// ─── Options ──────────────────────────────────────────────────────────────────

const CATEGORY_OPTIONS  = CATEGORIES.map((c) => ({ value: c, label: c }));
const CONDITION_OPTIONS = [
  { value: "new",      label: "New" },
  { value: "like_new", label: "Like New" },
  { value: "good",     label: "Good" },
  { value: "fair",     label: "Fair" },
  { value: "parts",    label: "For Parts" },
];

// ─── Sort ─────────────────────────────────────────────────────────────────────

type SortKey = "newest" | "price-asc" | "price-desc" | "nearest";

function sortListings(listings: Listing[], sort: SortKey): Listing[] {
  return [...listings].sort((a, b) => {
    if (sort === "price-asc")  return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "newest")     return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    return 0;
  });
}

// ─── Filter application ───────────────────────────────────────────────────────

function applyFilters(listings: Listing[], f: Filters, q: string): Listing[] {
  let result = listings;
  if (f.categories.length > 0)  result = result.filter((l) => f.categories.includes(l.category));
  if (f.conditions.length > 0)  result = result.filter((l) => f.conditions.includes(l.condition));
  if (f.minPrice)               result = result.filter((l) => l.price >= Number(f.minPrice));
  if (f.maxPrice)               result = result.filter((l) => l.price <= Number(f.maxPrice));
  if (f.thisWeek) {
    const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
    result = result.filter((l) => new Date(l.createdAt).getTime() >= cutoff);
  }
  if (q) {
    const query = q.toLowerCase();
    result = result.filter((l) => l.title.toLowerCase().includes(query) || l.description.toLowerCase().includes(query));
  }
  return result;
}

// ─── Active filter chips ──────────────────────────────────────────────────────

type ChipDef = { id: string; label: string; onClear: () => void };

function buildChips(f: Filters, update: (patch: Partial<Filters>) => void): ChipDef[] {
  const chips: ChipDef[] = [];
  if (f.categories.length > 0)
    chips.push({ id: "cat", label: f.categories.length === 1 ? f.categories[0] : `${f.categories.length} categories`, onClear: () => update({ categories: [] }) });
  if (f.conditions.length > 0)
    chips.push({ id: "cond", label: f.conditions.length === 1 ? CONDITION_LABELS[f.conditions[0] as keyof typeof CONDITION_LABELS] : `${f.conditions.length} conditions`, onClear: () => update({ conditions: [] }) });
  if (f.minPrice || f.maxPrice) {
    const label = f.minPrice && f.maxPrice ? `$${f.minPrice}–$${f.maxPrice}` : f.minPrice ? `$${f.minPrice}+` : `Up to $${f.maxPrice}`;
    chips.push({ id: "price", label, onClear: () => update({ minPrice: "", maxPrice: "" }) });
  }
  if (f.distance)
    chips.push({ id: "dist", label: `${f.distance} miles`, onClear: () => update({ distance: "" }) });
  if (f.thisWeek)
    chips.push({ id: "week", label: "This week", onClear: () => update({ thisWeek: false }) });
  if (f.priceReduced)
    chips.push({ id: "reduced", label: "Price reduced", onClear: () => update({ priceReduced: false }) });
  if (f.sellerRating)
    chips.push({ id: "rating", label: `${f.sellerRating}+ stars`, onClear: () => update({ sellerRating: "" }) });
  return chips;
}

function ActiveChip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full border-2 border-[#9900ff] bg-[#9900ff]/8 text-[#9900ff] text-sm font-bold whitespace-nowrap">
      {label}
      <button onClick={onClear} className="flex items-center justify-center rounded-full hover:bg-[#9900ff]/20 p-0.5 transition-colors">
        <X className="size-3.5" />
      </button>
    </span>
  );
}

// ─── Price range input ────────────────────────────────────────────────────────

function PriceRangeInput({ min, max, onMinChange, onMaxChange }: {
  min: string; max: string; onMinChange: (v: string) => void; onMaxChange: (v: string) => void;
}) {
  const minRef = useRef<HTMLInputElement>(null);
  const maxRef = useRef<HTMLInputElement>(null);
  const slotClass = "flex items-center gap-1";
  const prefixClass = "text-[#777] font-medium text-base select-none";
  const inputClass = "bg-transparent outline-none font-medium text-base text-[#333] placeholder:text-[#777] w-[4ch]";
  return (
    <div className="flex h-14 items-center bg-white border-3 border-[#333] rounded-2xl px-4 gap-3 focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-[#9900ff] transition-shadow">
      <div className={slotClass}>
        <span className={prefixClass}>$</span>
        <input ref={minRef} type="text" inputMode="numeric" pattern="[0-9]*" placeholder="Min" value={min}
          onChange={(e) => onMinChange(e.target.value.replace(/\D/g, ""))}
          onKeyDown={(e) => { if (e.key === "Backspace" && min === "") minRef.current?.focus(); }}
          className={inputClass} />
      </div>
      <span className="text-[#ddd] select-none font-bold">/</span>
      <div className={slotClass}>
        <span className={prefixClass}>$</span>
        <input ref={maxRef} type="text" inputMode="numeric" pattern="[0-9]*" placeholder="Max" value={max}
          onChange={(e) => onMaxChange(e.target.value.replace(/\D/g, ""))}
          onKeyDown={(e) => { if (e.key === "Backspace" && max === "") minRef.current?.focus(); }}
          className={inputClass} />
      </div>
    </div>
  );
}

// ─── Toggle pill ──────────────────────────────────────────────────────────────

function Pill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className={`px-3 py-1.5 text-sm font-bold rounded-full border-2 transition-all whitespace-nowrap ${active ? "bg-[#9900ff] text-white border-[#9900ff]" : "bg-white text-[#333] border-[#333] hover:bg-[#f5f5f5]"}`}>
      {label}
    </button>
  );
}

// ─── Section label ────────────────────────────────────────────────────────────

function FilterLabel({ children }: { children: React.ReactNode }) {
  return <p className="font-bold text-sm text-black uppercase tracking-wider mb-2" style={{ fontFamily: "Public Sans" }}>{children}</p>;
}

// ─── Grid / compact views ─────────────────────────────────────────────────────

function GridView({ listings }: { listings: Listing[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {listings.map((l) => <ListingCard key={l.id} listing={l} />)}
    </div>
  );
}

function CompactView({ listings }: { listings: Listing[] }) {
  return (
    <div className="border-4 border-black rounded-xl overflow-hidden bg-white shadow-[0_5px_0_0_#000]">
      {listings.map((l, i) => (
        <Link key={l.id} href={`/listings/${l.id}`} className="no-underline block">
          <div className={`flex items-center gap-3 px-4 py-3 hover:bg-[#9900ff]/5 transition-colors ${i < listings.length - 1 ? "border-b-2 border-[#eee]" : ""}`}>
            <div className="relative w-10 h-10 shrink-0 rounded-lg overflow-hidden border-2 border-[#eee]">
              {l.photos[0] && <Image src={l.photos[0]} alt={l.title} fill className="object-cover" sizes="40px" />}
            </div>
            <p className="font-bold text-[#333] text-sm flex-1 min-w-0 truncate">{l.title}</p>
            <span className="text-xs text-[#888] hidden sm:block shrink-0 w-28 truncate">{l.category}</span>
            <Badge variant="outline" className="hidden md:flex shrink-0">{CONDITION_LABELS[l.condition]}</Badge>
            <span className="text-xs text-[#888] hidden sm:block shrink-0 w-32 truncate">📍 {l.pickupLabel}</span>
            <span className="font-black text-base text-[#333] shrink-0 ml-2">${l.price.toLocaleString()}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

// ─── View switcher icons ──────────────────────────────────────────────────────

function IconGrid({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="1" y="1" width="7" height="7" rx="1.5" fill={active ? "white" : "#333"} />
      <rect x="10" y="1" width="7" height="7" rx="1.5" fill={active ? "white" : "#333"} />
      <rect x="1" y="10" width="7" height="7" rx="1.5" fill={active ? "white" : "#333"} />
      <rect x="10" y="10" width="7" height="7" rx="1.5" fill={active ? "white" : "#333"} />
    </svg>
  );
}

function IconList({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="1" y="2" width="4" height="4" rx="1" fill={active ? "white" : "#333"} />
      <rect x="7" y="3" width="10" height="2" rx="1" fill={active ? "white" : "#333"} />
      <rect x="1" y="7" width="4" height="4" rx="1" fill={active ? "white" : "#333"} />
      <rect x="7" y="8" width="10" height="2" rx="1" fill={active ? "white" : "#333"} />
      <rect x="1" y="12" width="4" height="4" rx="1" fill={active ? "white" : "#333"} />
      <rect x="7" y="13" width="10" height="2" rx="1" fill={active ? "white" : "#333"} />
    </svg>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const MY_CATS_VALUE = "__my__";

function ListingsContent() {
  const [view, setView] = useState<"grid" | "compact">("grid");
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  // Read user's preferred categories from localStorage (set in account preferences)
  const [myCategories, setMyCategories] = useState<string[]>([]);
  useEffect(() => {
    try {
      const stored = localStorage.getItem("hb_category_prefs");
      if (stored) setMyCategories(JSON.parse(stored));
    } catch {}
  }, []);

  function handleCategoryChange(value: string) {
    if (value === "all") router.push("/listings");
    else router.push(`/listings?category=${encodeURIComponent(value)}`);
  }

  // When "My categories" is active, resolve the real category list to filter by
  const activeCategoryFilter =
    categoryParam === MY_CATS_VALUE ? myCategories : null;

  const q = searchParams.get("q") ?? "";
  const [sort, setSort] = useState<SortKey>("newest");
  const [sheetOpen, setSheetOpen] = useState(false);

  // Applied filters — what actually filters results + shows as chips
  const [applied, setApplied] = useState<Filters>({ ...DEFAULT_FILTERS });
  // Draft filters — what's being edited in the sheet
  const [draft, setDraft] = useState<Filters>({ ...DEFAULT_FILTERS });

  function openSheet() {
    setDraft({ ...applied });
    setSheetOpen(true);
  }

  function applyFiltersFromSheet() {
    setApplied({ ...draft });
    setSheetOpen(false);
  }

  function updateApplied(patch: Partial<Filters>) {
    setApplied((prev) => ({ ...prev, ...patch }));
  }

  const chips = buildChips(applied, updateApplied);
  const hasFilters = chips.length > 0;

  const listings = sortListings(
    applyFilters(MOCK_LISTINGS, applied, q).filter((l) => {
      if (activeCategoryFilter) return activeCategoryFilter.includes(l.category);
      if (categoryParam && categoryParam !== MY_CATS_VALUE) return l.category === categoryParam;
      return true;
    }),
    sort
  );

  return (
    <div className="max-w-6xl mx-auto px-4 pt-[28px] pb-8">

      {/* Title + controls — single row */}
      <div className="flex items-center justify-between gap-4 mb-3">

        {/* Left: Browsing [category] */}
        <div className="flex items-baseline gap-3 shrink-0">
          <span className="text-3xl font-black text-[#333]" style={{ fontFamily: "Public Sans" }}>Browsing</span>
          <Select value={categoryParam ?? "all"} onValueChange={handleCategoryChange}>
            <SelectTrigger
              className="w-auto h-auto border-0 border-b-2 border-[#333] bg-transparent px-0 pb-1 pt-0 text-3xl font-black text-[#333] focus:ring-0 focus:ring-offset-0 data-[state=open]:ring-0 data-[state=open]:ring-offset-0 data-[state=open]:border-[#9900ff] data-[state=open]:text-[#9900ff] hover:text-[#9900ff] hover:border-[#9900ff] transition-colors gap-8 rounded-none [&_svg]:text-current [&_svg]:transition-colors"
              style={{ fontFamily: "Public Sans", boxShadow: "none" }}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All listings</SelectItem>
              {myCategories.length > 0 && (
                <SelectItem value={MY_CATS_VALUE}>My categories</SelectItem>
              )}
              {CATEGORY_NAV.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>{cat.value}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Right: Filters / Sort / View */}
        <div className="flex items-center gap-3 shrink-0">

          {/* Filter button */}
          <button
            onClick={openSheet}
            className={`h-14 flex items-center gap-2 px-4 border-3 rounded-2xl font-bold text-base transition-colors ${hasFilters ? "bg-[#333] text-white border-[#333] hover:bg-[#111]" : "bg-white text-[#333] border-[#333] hover:bg-[#f5f5f5]"}`}
          >
            <SlidersHorizontal className="size-5" />
            Filters
            {hasFilters && <span className="bg-[#eee] text-[#333] text-xs font-black rounded-full w-5 h-5 flex items-center justify-center">{chips.length}</span>}
          </button>

          {/* Sort */}
          <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
            <SelectTrigger className="w-44 pr-[14px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest first</SelectItem>
              <SelectItem value="price-asc">Price: low to high</SelectItem>
              <SelectItem value="price-desc">Price: high to low</SelectItem>
              <SelectItem value="nearest">Nearest first</SelectItem>
            </SelectContent>
          </Select>

          {/* View switcher */}
          <div className="flex border-3 border-[#333] rounded-2xl overflow-hidden" style={{ height: "56px" }}>
            <button onClick={() => setView("grid")} className={`flex items-center justify-center w-14 h-full transition-colors ${view === "grid" ? "bg-[#333]" : "bg-white hover:bg-[#f5f5f5]"}`} aria-label="Grid view">
              <IconGrid active={view === "grid"} />
            </button>
            <div className="w-[3px] bg-[#333]" />
            <button onClick={() => setView("compact")} className={`flex items-center justify-center w-14 h-full transition-colors ${view === "compact" ? "bg-[#333]" : "bg-white hover:bg-[#f5f5f5]"}`} aria-label="List view">
              <IconList active={view === "compact"} />
            </button>
          </div>

        </div>
      </div>

      {/* Active filter chips */}
      {hasFilters && (
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {chips.map((chip) => (
            <ActiveChip key={chip.id} label={chip.label} onClear={chip.onClear} />
          ))}
          <div className="w-px h-5 bg-[#ddd] mx-1" />
          <button
            onClick={() => setApplied({ ...DEFAULT_FILTERS })}
            className="px-3 py-1.5 text-sm font-bold rounded-full border-2 border-[#9900ff] text-[#9900ff] bg-white hover:bg-[#9900ff]/5 transition-all whitespace-nowrap"
          >
            ✕ Clear all
          </button>
        </div>
      )}

      {/* Results count */}
      <p className="text-sm text-[#888] font-medium mb-4">
        {listings.length} listing{listings.length !== 1 ? "s" : ""}
        {q ? ` for "${q}"` : ""}
      </p>

      {/* Listings */}
      {listings.length > 0 ? (
        view === "grid" ? <GridView listings={listings} /> : <CompactView listings={listings} />
      ) : (
        <div className="text-center py-20">
          <p className="text-4xl mb-3">🔍</p>
          <p className="font-black text-[#333] text-lg">No listings found</p>
          <p className="text-sm text-[#888] mt-1">Try adjusting your filters.</p>
        </div>
      )}

      {/* Filter sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="right" className="w-full max-w-[400px] rounded-l-none">
          <SheetHeader className="border-b-2 border-[#bbb]">
            <SheetTitle>Filters</SheetTitle>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto flex flex-col gap-6 px-6 py-6">

            {/* Category */}
            <div>
              <FilterLabel>Category</FilterLabel>
              <MultiCombobox
                options={CATEGORY_OPTIONS}
                defaultLabel="All categories"
                value={draft.categories}
                onChange={(v) => setDraft((d) => ({ ...d, categories: v }))}
                className="[&>div]:hidden"
              />
            </div>

            {/* Condition */}
            <div>
              <FilterLabel>Condition</FilterLabel>
              <MultiCombobox
                options={CONDITION_OPTIONS}
                placeholder="Any condition"
                value={draft.conditions}
                onChange={(v) => setDraft((d) => ({ ...d, conditions: v }))}
                className="[&>div]:hidden"
              />
            </div>

            {/* Price */}
            <div>
              <FilterLabel>Price</FilterLabel>
              <div className="w-[60%]">
              <PriceRangeInput
                min={draft.minPrice}
                max={draft.maxPrice}
                onMinChange={(v) => setDraft((d) => ({ ...d, minPrice: v }))}
                onMaxChange={(v) => setDraft((d) => ({ ...d, maxPrice: v }))}
              />
              </div>
            </div>

            {/* Location */}
            <div>
              <FilterLabel>Location</FilterLabel>
              <div className="flex gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  placeholder="ZIP"
                  value={draft.zip}
                  onChange={(e) => setDraft((d) => ({ ...d, zip: e.target.value.replace(/\D/g, "") }))}
                  className="h-14 w-24 shrink-0 px-4 bg-white border-3 border-[#333] rounded-2xl font-medium text-base text-[#333] placeholder:text-[#777] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#9900ff] transition-shadow"
                />
                <Select
                  value={draft.distance || undefined}
                  onValueChange={(v) => setDraft((d) => ({ ...d, distance: v }))}
                  disabled={draft.zip.length < 5}
                >
                  <SelectTrigger className="flex-1 pr-[14px]">
                    <SelectValue placeholder="Distance" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 miles</SelectItem>
                    <SelectItem value="10">10 miles</SelectItem>
                    <SelectItem value="25">25 miles</SelectItem>
                    <SelectItem value="50">50 miles</SelectItem>
                    <SelectItem value="100">100 miles</SelectItem>
                    <SelectItem value="200">200 miles</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Seller rating */}
            <div>
              <FilterLabel>Seller rating</FilterLabel>
              <Select
                value={draft.sellerRating || undefined}
                onValueChange={(v) => setDraft((d) => ({ ...d, sellerRating: v }))}
              >
                <SelectTrigger className="w-full pr-[14px]">
                  <SelectValue placeholder="Any rating" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">0+ stars</SelectItem>
                  <SelectItem value="1">1+ stars</SelectItem>
                  <SelectItem value="2">2+ stars</SelectItem>
                  <SelectItem value="3">3+ stars</SelectItem>
                  <SelectItem value="4">4+ stars</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Toggle pills */}
            <div>
              <FilterLabel>Latest Updates</FilterLabel>
              <div className="flex flex-wrap gap-2">
                <Pill label="This week" active={draft.thisWeek} onClick={() => setDraft((d) => ({ ...d, thisWeek: !d.thisWeek }))} />
                <Pill label="Price reduced" active={draft.priceReduced} onClick={() => setDraft((d) => ({ ...d, priceReduced: !d.priceReduced }))} />
              </div>
            </div>

          </div>

          <SheetFooter className="gap-4 border-t-2 border-[#bbb] shadow-[0_-12px_28px_rgba(0,0,0,0.14)] pt-6">
            <HulibButton color="purple" size="lg" className="w-full justify-center" onClick={applyFiltersFromSheet}>
              Apply filters
            </HulibButton>
            <button
              onClick={() => {
                setDraft({ ...DEFAULT_FILTERS });
                setApplied({ ...DEFAULT_FILTERS });
                setSheetOpen(false);
              }}
              className="text-sm font-bold text-[#999] hover:text-[#333] transition-colors text-center mt-4"
              style={{ fontFamily: "Public Sans" }}
            >
              Reset all
            </button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export default function ListingsPage() {
  return (
    <Suspense fallback={null}>
      <ListingsContent />
    </Suspense>
  );
}
