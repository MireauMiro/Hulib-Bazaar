"use client";
import { useState } from "react";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLaptop,
  faCouch,
  faShirt,
  faGamepad,
  faCar,
  faGuitar,
  faBox,
  faHouse,
} from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

config.autoAddCss = false;

// ─── Data ─────────────────────────────────────────────────────────────────────

export type CategoryValue =
  | "Electronics"
  | "Furniture"
  | "Clothing"
  | "Hobbies"
  | "Autos"
  | "Home Goods"
  | "Musical Instruments"
  | "Other";

export const CATEGORY_NAV: { value: CategoryValue; label: string; icon: IconDefinition }[] = [
  { value: "Electronics",         label: "Electronics", icon: faLaptop  },
  { value: "Furniture",           label: "Furniture",   icon: faCouch   },
  { value: "Clothing",            label: "Clothing",    icon: faShirt   },
  { value: "Home Goods",          label: "Home Goods",  icon: faHouse   },
  { value: "Hobbies",             label: "Hobbies",     icon: faGamepad },
  { value: "Autos",               label: "Autos",       icon: faCar     },
  { value: "Musical Instruments", label: "Music",       icon: faGuitar  },
  { value: "Other",               label: "Other",       icon: faBox     },
];

// ─── Press-effect button ──────────────────────────────────────────────────────

const SHADOW_REST    = 10;
const SHADOW_PRESSED = 6;
const PRESS_OFFSET   = SHADOW_REST - SHADOW_PRESSED;

function CategoryButton({
  item,
  active,
  onClick,
}: {
  item: (typeof CATEGORY_NAV)[number];
  active: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  const pressTransition = hovered
    ? "box-shadow 250ms ease-out, transform 250ms ease-out"
    : "box-shadow 250ms ease-in,  transform 250ms ease-in";

  const stripH     = hovered ? SHADOW_PRESSED : SHADOW_REST;
  const stripColor = hovered || active ? "#6a00b1" : "#333";
  const boxShadow  = `0 ${stripH}px 0 0 ${stripColor}`;

  // Gradient border is always present underneath;
  // a dark overlay cross-fades out on hover to reveal it.
  const overlayVisible = !hovered && !active;

  return (
    <div className="pb-[10px]">
      {/* Gradient border wrapper — 3px padding = border thickness */}
      <div
        style={{
          position: "relative",
          borderRadius: "16px",
          padding: "3px",
          background: "linear-gradient(to top, #6a00b1, #cc44ff)",
          boxShadow,
          transform: `translateY(${hovered ? PRESS_OFFSET : 0}px)`,
          transition: pressTransition,
        }}
      >
        {/* Dark overlay that fades out to reveal gradient border on hover */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "16px",
            background: "#333",
            opacity: overlayVisible ? 1 : 0,
            transition: "opacity 200ms ease",
            pointerEvents: "none",
          }}
        />

        {/* Button face */}
        <button
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={onClick}
          className="relative w-full flex flex-col items-center justify-center gap-2 py-4 px-2 font-bold select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#9900ff]"
          style={{
            fontFamily: "Public Sans",
            borderRadius: "13px",
            backgroundColor: active ? "#9900ff" : "#fff",
            color: active ? "#fff" : hovered ? "#9900ff" : "#333",
            transition: "background-color 200ms ease, color 200ms ease",
          }}
        >
          <FontAwesomeIcon icon={item.icon} className="text-2xl w-6 h-6" />
          <span className="text-xs font-black whitespace-nowrap">{item.label}</span>
        </button>
      </div>
    </div>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

export function CategoryNav({
  active,
  onChange,
}: {
  active: CategoryValue | null;
  onChange: (v: CategoryValue | null) => void;
}) {
  return (
    <div
      className="grid gap-5"
      style={{ gridTemplateColumns: `repeat(${CATEGORY_NAV.length}, 1fr)` }}
    >
      {CATEGORY_NAV.map((cat) => (
        <CategoryButton
          key={cat.value}
          item={cat}
          active={active === cat.value}
          onClick={() => onChange(active === cat.value ? null : cat.value)}
        />
      ))}
    </div>
  );
}
