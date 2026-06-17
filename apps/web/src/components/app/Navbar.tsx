"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, Clock, Settings, LogOut, Package, ChevronDown } from "lucide-react";
import { HulibButton } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// ─── Mock auth ────────────────────────────────────────────────────────────────

const MOCK_USER = {
  displayName: "Mireau",
  fullName: "Mireau K.",
  avatarUrl: null as string | null,
};

const SEED_SEARCHES = ["MacBook Air", "dining chairs", "bike", "headphones", "Le Creuset"];

// ─── Shared transition ────────────────────────────────────────────────────────

const T = "300ms ease";

// ─── Avatar ───────────────────────────────────────────────────────────────────

function Avatar({ user, compact }: { user: typeof MOCK_USER; compact: boolean }) {
  return (
    <div
      style={{
        width: compact ? "26px" : "30px",
        height: compact ? "26px" : "30px",
        transition: `width ${T}, height ${T}`,
      }}
      className="rounded-full bg-[#9900ff] flex items-center justify-center shrink-0 overflow-hidden"
    >
      {user.avatarUrl ? (
        <img src={user.avatarUrl} alt={user.displayName} className="w-full h-full object-cover" />
      ) : (
        <span
          className="text-white font-black"
          style={{
            fontFamily: "Public Sans",
            fontSize: compact ? "10px" : "11px",
            transition: `font-size ${T}`,
          }}
        >
          {user.displayName.slice(0, 2).toUpperCase()}
        </span>
      )}
    </div>
  );
}

// ─── Nav button ───────────────────────────────────────────────────────────────

function NavButton({
  children,
  compact,
  filled,
  onClick,
  href,
}: {
  children: React.ReactNode;
  compact: boolean;
  filled?: boolean;
  onClick?: () => void;
  href?: string;
}) {
  const [hovered, setHovered] = useState(false);

  const SHADOW_NORMAL  = 8;
  const SHADOW_PRESSED = 4;
  const PRESS_OFFSET   = SHADOW_NORMAL - SHADOW_PRESSED;

  const pressed = hovered && !compact;
  const shadowColor = filled ? "#6a00b1" : "#000";

  const style: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Public Sans",
    fontWeight: 800,
    cursor: "pointer",
    textDecoration: "none",
    whiteSpace: "nowrap",
    border: filled ? "none" : "3px solid #333",
    borderRadius: compact ? "999px" : "8px",
    height: compact ? "32px" : "44px",
    padding: compact ? "0 13px" : "0 18px",
    fontSize: compact ? "13px" : "16px",
    background: filled ? "linear-gradient(to bottom, #bb33ff, #9900ff)" : "white",
    color: filled ? "white" : "#333",
    // Positioning: 2px up in normal state (not compact), no shift when compact
    position: "relative",
    top: compact ? "0px" : "-2px",
    boxShadow: compact
      ? "none"
      : `0 ${pressed ? SHADOW_PRESSED : SHADOW_NORMAL}px 0 0 ${shadowColor}`,
    // Transform handles press only (no longer encodes the -2px offset)
    transform: `translateY(${pressed && !compact ? PRESS_OFFSET : 0}px)`,
    transition: [
      `height ${T}`,
      `padding ${T}`,
      `font-size ${T}`,
      `border-radius ${T}`,
      `top ${T}`,
      pressed
        ? "box-shadow 270ms cubic-bezier(0.34,0,0.36,1), transform 270ms cubic-bezier(0.34,0,0.36,1)"
        : `box-shadow 420ms cubic-bezier(0.34,0,0.36,1), transform 420ms cubic-bezier(0.34,0,0.36,1)`,
    ].join(", "),
  };

  const handlers = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
  };

  if (href) return <Link href={href} style={style} {...handlers}>{children}</Link>;
  return <button type="button" style={style} onClick={onClick} {...handlers}>{children}</button>;
}

// ─── Account button (dropdown trigger with hulib outline) ─────────────────────

function AccountButton({ user, compact }: { user: typeof MOCK_USER; compact: boolean }) {
  const [hovered, setHovered] = useState(false);

  const SHADOW_NORMAL  = 8;
  const SHADOW_PRESSED = 4;
  const PRESS_OFFSET   = SHADOW_NORMAL - SHADOW_PRESSED;
  const pressed = hovered && !compact;

  const style: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: compact ? "5px" : "7px",
    fontFamily: "Public Sans",
    fontWeight: 800,
    cursor: "pointer",
    // Border fades out in compact state — keep width so layout doesn't shift
    border: "3px solid",
    borderColor: compact ? "transparent" : "#333",
    // Always pill — this is an avatar chip, not a square action button
    borderRadius: "999px",
    height: compact ? "32px" : "44px",
    padding: compact ? "0 4px 0 7px" : "0 5px 0 10px",
    background: "white",
    color: "#333",
    position: "relative",
    top: compact ? "0px" : "-2px",
    boxShadow: compact
      ? "none"
      : `0 ${pressed ? SHADOW_PRESSED : SHADOW_NORMAL}px 0 0 #000`,
    transform: `translateY(${pressed && !compact ? PRESS_OFFSET : 0}px)`,
    transition: [
      `height ${T}`,
      `padding ${T}`,
      `gap ${T}`,
      `top ${T}`,
      `border-color ${T}`,
      pressed
        ? "box-shadow 270ms cubic-bezier(0.34,0,0.36,1), transform 270ms cubic-bezier(0.34,0,0.36,1)"
        : `box-shadow 420ms cubic-bezier(0.34,0,0.36,1), transform 420ms cubic-bezier(0.34,0,0.36,1)`,
    ].join(", "),
    outline: "none",
  };

  return (
    <DropdownMenuTrigger asChild>
      <button
        style={style}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="focus-visible:ring-2 focus-visible:ring-[#9900ff] focus-visible:ring-offset-2"
      >
        <span
          style={{
            fontFamily: "Public Sans",
            fontSize: compact ? "13px" : "15px",
            fontWeight: 800,
            transition: `font-size ${T}`,
            whiteSpace: "nowrap",
          }}
        >
          {user.displayName}
        </span>
        <ChevronDown
          style={{
            width: compact ? "12px" : "13px",
            height: compact ? "12px" : "13px",
            transition: `width ${T}, height ${T}`,
            color: "#888",
          }}
        />
        <Avatar user={user} compact={compact} />
      </button>
    </DropdownMenuTrigger>
  );
}

// ─── Search bar ───────────────────────────────────────────────────────────────

function NavSearchBar({ compact }: { compact: boolean }) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);
  const [recents, setRecents] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("hb_recent_searches");
      setRecents(stored ? JSON.parse(stored) : SEED_SEARCHES);
      if (!stored) localStorage.setItem("hb_recent_searches", JSON.stringify(SEED_SEARCHES));
    } catch { setRecents(SEED_SEARCHES); }
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setFocused(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const submit = useCallback((term: string) => {
    const q = term.trim();
    if (!q) return;
    const updated = [q, ...recents.filter(s => s.toLowerCase() !== q.toLowerCase())].slice(0, 6);
    setRecents(updated);
    try { localStorage.setItem("hb_recent_searches", JSON.stringify(updated)); } catch {}
    setValue("");
    setFocused(false);
    router.push(`/listings?q=${encodeURIComponent(q)}`);
  }, [recents, router]);

  const removeRecent = (term: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = recents.filter(s => s !== term);
    setRecents(updated);
    try { localStorage.setItem("hb_recent_searches", JSON.stringify(updated)); } catch {}
  };

  const showDropdown = focused && recents.length > 0;
  const btnActive = hovered || btnHovered || focused;

  const pillHeight = compact ? "38px" : "54px";
  const fontSize   = compact ? "13px" : "15px";
  const iconSize   = compact ? 14 : 17;
  const btnWidth   = compact ? "44px" : "56px";

  return (
    <div ref={containerRef} className="relative w-full">

      {/* ── Pill ── */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: "flex",
          alignItems: "center",
          height: pillHeight,
          borderRadius: "999px",
          border: "3px solid #333",
          background: "white",
          overflow: "hidden",
          boxShadow: focused ? "0 0 0 2px white, 0 0 0 5px #9900ff" : "none",
          transition: `height ${T}, box-shadow 170ms ease`,
        }}
      >
        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={e => {
            if (e.key === "Enter") submit(value);
            if (e.key === "Escape") { setFocused(false); inputRef.current?.blur(); }
          }}
          placeholder="Search listings…"
          style={{
            flex: 1,
            minWidth: 0,
            padding: "0 0 0 20px",
            border: "none",
            outline: "none",
            background: "transparent",
            fontFamily: "Public Sans",
            fontSize,
            fontWeight: 500,
            color: "#333",
            transition: `font-size ${T}`,
          }}
        />

        {/* Clear X */}
        {value && (
          <button
            type="button"
            onClick={() => { setValue(""); inputRef.current?.focus(); }}
            style={{
              flexShrink: 0,
              width: "28px",
              height: "28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: "#aaa",
              marginRight: "4px",
            }}
          >
            <X size={12} />
          </button>
        )}

        {/* ── Animated search button ── */}
        <button
          type="button"
          onMouseEnter={() => setBtnHovered(true)}
          onMouseLeave={() => setBtnHovered(false)}
          onClick={() => submit(value)}
          style={{
            position: "relative",
            flexShrink: 0,
            width: btnWidth,
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "none",
            cursor: "pointer",
            background: "transparent",
            transition: `width ${T}`,
          }}
        >
          <div style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, #cc55ff, #9900ff)",
            opacity: btnActive ? 1 : 0,
            transition: "opacity 450ms ease",
            pointerEvents: "none",
          }} />
          <Search
            size={iconSize}
            style={{
              position: "relative",
              zIndex: 1,
              color: btnActive ? "white" : "#333",
              transition: `color 450ms ease, width ${T}, height ${T}`,
            }}
          />
        </button>
      </div>

      {/* ── Recent searches dropdown ── */}
      {showDropdown && (
        <div style={{
          position: "absolute",
          top: "calc(100% + 8px)",
          left: 0,
          right: 0,
          background: "white",
          border: "3px solid #333",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 6px 0 0 #000",
          zIndex: 200,
          fontFamily: "Public Sans",
        }}>
          <p style={{
            padding: "10px 16px 6px",
            fontSize: "10px",
            fontWeight: 800,
            color: "#bbb",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
          }}>
            Recent searches
          </p>

          {recents.map(term => (
            <div
              key={term}
              className="group flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-[#f5f0ff] transition-colors"
              onMouseDown={e => { e.preventDefault(); submit(term); }}
            >
              <Clock size={13} style={{ color: "#ccc", flexShrink: 0 }} />
              <span className="flex-1 text-sm font-semibold text-[#333] group-hover:text-[#9900ff] transition-colors" style={{ fontFamily: "Public Sans" }}>
                {term}
              </span>
              <button
                type="button"
                onMouseDown={e => removeRecent(term, e)}
                className="opacity-0 group-hover:opacity-100 flex items-center justify-center w-5 h-5 rounded-full hover:bg-[#9900ff]/15 transition-all"
              >
                <X size={11} style={{ color: "#999" }} />
              </button>
            </div>
          ))}

          <div style={{ padding: "6px 16px 10px", borderTop: "1px solid #f0f0f0" }}>
            <button
              type="button"
              onMouseDown={e => {
                e.preventDefault();
                setRecents([]);
                try { localStorage.removeItem("hb_recent_searches"); } catch {}
              }}
              className="text-xs font-bold text-[#bbb] hover:text-[#9900ff] transition-colors"
              style={{ fontFamily: "Public Sans", background: "none", border: "none", cursor: "pointer" }}
            >
              Clear history
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

export function Navbar() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const headerHeight = scrolled ? "60px" : "96px";
  const logoSize     = scrolled ? "18px" : "24px";

  return (
    <header
      className="border-b-2 border-[#333] bg-white sticky top-0 z-50"
      style={{
        height: headerHeight,
        transition: `height ${T}`,
      }}
    >
      <div
        className="max-w-6xl mx-auto px-4 flex items-center justify-between gap-6"
        style={{ height: "100%" }}
      >

        {/* Logo — left */}
        <Link
          href="/"
          className="font-black tracking-tight text-[#333] no-underline shrink-0"
          style={{
            fontFamily: "Public Sans",
            fontSize: logoSize,
            transition: `font-size ${T}`,
          }}
        >
          Hulib Bazaar
        </Link>

        {/* Right group: search + nav buttons */}
        <div className="flex items-center gap-4 shrink-0">

          {/* Search */}
          <div style={{ width: scrolled ? "260px" : "340px", transition: `width ${T}` }}>
            <NavSearchBar compact={scrolled} />
          </div>

          {/* Logged out */}
          {!loggedIn && (
            <nav className="flex items-center gap-4">
              <NavButton compact={scrolled} href="/listings">Browse</NavButton>
              <NavButton compact={scrolled} filled onClick={() => setLoggedIn(true)}>Login</NavButton>
            </nav>
          )}

          {/* Logged in */}
          {loggedIn && (
            <nav className="flex items-center gap-4">
              <NavButton compact={scrolled} href="/listings">Browse</NavButton>
              <NavButton compact={scrolled} filled href="/sell">+ Post listing</NavButton>

              <DropdownMenu>
                <AccountButton user={MOCK_USER} compact={scrolled} />
                <DropdownMenuContent align="end" className="w-52">
                  <div className="px-3 py-2 border-b border-[#333]/10 mb-1">
                    <p className="font-black text-sm text-[#333]" style={{ fontFamily: "Public Sans" }}>{MOCK_USER.displayName}</p>
                    <p className="text-xs text-[#888] font-medium" style={{ fontFamily: "Public Sans" }}>{MOCK_USER.fullName}</p>
                  </div>
                  <DropdownMenuItem asChild>
                    <Link href="/account/listings" className="no-underline flex items-center gap-2 cursor-pointer">
                      <Package className="size-4" /> My listings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/account/settings" className="no-underline flex items-center gap-2 cursor-pointer">
                      <Settings className="size-4" /> Account settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="text-red-600 focus:text-red-600 focus:bg-red-50 flex items-center gap-2 cursor-pointer"
                    onClick={() => setLoggedIn(false)}
                  >
                    <LogOut className="size-4" /> Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>
          )}

        </div>
      </div>
    </header>
  );
}
