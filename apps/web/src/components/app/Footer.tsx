import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t-2 border-[#333] mt-12">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-black text-[#333] text-base" style={{ fontFamily: "Public Sans" }}>
            Hulib Bazaar
          </p>
          <p className="text-xs text-[#bbb] mt-1" style={{ fontFamily: "Public Sans" }}>
            © {new Date().getFullYear()} Hulib Bazaar. All rights reserved.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {[
            { label: "About", href: "/about" },
            { label: "How it works", href: "/how-it-works" },
            { label: "Safety tips", href: "/safety" },
            { label: "Privacy policy", href: "/privacy" },
            { label: "Terms of service", href: "/terms" },
            { label: "Contact", href: "/contact" },
          ].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="underline-center text-sm font-medium text-[#888] hover:text-[#9900ff] transition-colors no-underline"
              style={{ fontFamily: "Public Sans" }}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
