"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ListingCard } from "@/components/app/ListingCard";
import { MOCK_LISTINGS } from "@/lib/mock-data";
import { HulibButton } from "@/components/ui/button";
import { CategoryNav, type CategoryValue } from "@/components/app/CategoryNav";

export default function HomePage() {
  const router = useRouter();
  const recentListings = MOCK_LISTINGS.slice(0, 4);

  function handleCategorySelect(v: CategoryValue | null) {
    if (v) router.push(`/listings?category=${encodeURIComponent(v)}`);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 pt-[28px] pb-12">
      {/* Categories */}
      <CategoryNav active={null} onChange={handleCategorySelect} />

      {/* Hero */}
      <section className="mt-14 mb-14">
        <h1 className="text-6xl font-black leading-tight mb-4 text-[#333]" style={{ fontFamily: "Public Sans" }}>
          Buy and sell in<br />Portland.
        </h1>
        <p className="text-lg text-[#888] max-w-xl mb-8 font-medium" style={{ fontFamily: "Public Sans" }}>
          A local marketplace built on trust. No shipping, no strangers — just people in your community.
        </p>
        <div className="flex items-center gap-4 flex-wrap">
          <HulibButton asChild color="purple" size="lg">
            <Link href="/listings">Browse</Link>
          </HulibButton>
          <HulibButton asChild color="black" variant="outline" size="lg">
            <Link href="/login">Login</Link>
          </HulibButton>
          <Link
            href="/register"
            className="font-bold text-base text-[#888] hover:text-[#333] transition-colors no-underline"
            style={{ fontFamily: "Public Sans" }}
          >
            Register
          </Link>
        </div>
      </section>

      {/* Recent listings */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black text-[#333]" style={{ fontFamily: "Public Sans" }}>Recent listings</h2>
          <HulibButton asChild color="purple" variant="text" size="sm">
            <Link href="/listings">See all →</Link>
          </HulibButton>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {recentListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>
    </div>
  );
}
