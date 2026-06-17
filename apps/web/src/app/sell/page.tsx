"use client";
import { useState, useRef } from "react";
import { Check, X, ImagePlus } from "lucide-react";
import { CATEGORIES, CONDITION_LABELS } from "@/lib/mock-data";
import { HulibButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { MultiCombobox } from "@/components/ui/combobox";
import {
  Select, SelectTrigger, SelectContent, SelectItem, SelectValue,
} from "@/components/ui/select";

const CATEGORY_OPTIONS = CATEGORIES.map((c) => ({ value: c, label: c }));

// ─── Types ────────────────────────────────────────────────────────────────────

type Step = 1 | 2 | 3;

const STEPS: { num: Step; label: string }[] = [
  { num: 1, label: "Photos"       },
  { num: 2, label: "Item details" },
  { num: 3, label: "Price & pickup" },
];

// ─── Progress bar ─────────────────────────────────────────────────────────────

function ProgressBar({ current }: { current: Step }) {
  return (
    <div className="flex items-center mb-10">
      {STEPS.map((step, i) => {
        const done   = current > step.num;
        const active = current === step.num;
        return (
          <div key={step.num} className="flex items-center flex-1 last:flex-none">
            {/* Circle */}
            <div className="flex flex-col items-center gap-1.5 shrink-0">
              <div
                className="w-9 h-9 rounded-full border-3 flex items-center justify-center transition-colors"
                style={{
                  backgroundColor: done || active ? "#9900ff" : "#fff",
                  borderColor:     done || active ? "#9900ff" : "#ccc",
                }}
              >
                {done ? (
                  <Check className="size-4 text-white" strokeWidth={3} />
                ) : (
                  <span
                    className="text-sm font-black"
                    style={{
                      fontFamily: "Public Sans",
                      color: active ? "#fff" : "#999",
                    }}
                  >
                    {step.num}
                  </span>
                )}
              </div>
              <span
                className="text-xs font-bold whitespace-nowrap"
                style={{
                  fontFamily: "Public Sans",
                  color: done || active ? "#9900ff" : "#aaa",
                }}
              >
                {step.label}
              </span>
            </div>

            {/* Connector line */}
            {i < STEPS.length - 1 && (
              <div className="flex-1 h-[3px] mx-2 mb-5 rounded-full transition-colors"
                style={{ backgroundColor: current > step.num ? "#9900ff" : "#e5e5e5" }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Step 1 — Photos ──────────────────────────────────────────────────────────

function PhotoUpload({
  photos,
  onChange,
}: {
  photos: File[];
  onChange: (files: File[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFiles(files: FileList | null) {
    if (!files) return;
    const incoming = Array.from(files).filter(f => f.type.startsWith("image/"));
    const merged   = [...photos, ...incoming].slice(0, 8);
    onChange(merged);
  }

  function removePhoto(index: number) {
    onChange(photos.filter((_, i) => i !== index));
  }

  const [dragging, setDragging] = useState(false);

  return (
    <div className="space-y-4">
      {/* Drop zone */}
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className="rounded-2xl border-3 border-dashed p-12 flex flex-col items-center gap-3 cursor-pointer transition-colors"
        style={{
          borderColor: dragging ? "#9900ff" : "#ddd",
          backgroundColor: dragging ? "#f5eaff" : "#fafafa",
        }}
      >
        <ImagePlus className="size-10 text-[#bbb]" />
        <div className="text-center">
          <p className="font-black text-[#555] text-base" style={{ fontFamily: "Public Sans" }}>
            Drag photos here or click to upload
          </p>
          <p className="text-xs text-[#aaa] mt-1 font-medium" style={{ fontFamily: "Public Sans" }}>
            Up to 8 photos · JPG, PNG, WEBP · First photo is the cover
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* Previews */}
      {photos.length > 0 && (
        <div className="grid grid-cols-4 gap-3">
          {photos.map((file, i) => {
            const url = URL.createObjectURL(file);
            return (
              <div key={i} className="relative aspect-square rounded-xl overflow-hidden border-3 border-[#333] group">
                {i === 0 && (
                  <span
                    className="absolute top-1.5 left-1.5 z-10 bg-[#9900ff] text-white text-[10px] font-black px-2 py-0.5 rounded-full"
                    style={{ fontFamily: "Public Sans" }}
                  >
                    Cover
                  </span>
                )}
                <img src={url} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); removePhoto(i); }}
                  className="absolute top-1.5 right-1.5 z-10 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            );
          })}
          {photos.length < 8 && (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="aspect-square rounded-xl border-3 border-dashed border-[#ddd] flex items-center justify-center text-[#ccc] hover:border-[#9900ff] hover:text-[#9900ff] transition-colors"
            >
              <ImagePlus className="size-6" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Step 2 — Item details ────────────────────────────────────────────────────

function ItemDetails({
  data,
  onChange,
}: {
  data: { title: string; categories: string[]; condition: string; description: string };
  onChange: (patch: Partial<typeof data>) => void;
}) {
  return (
    <div className="space-y-6">
      <Input
        label="Title"
        placeholder="e.g. Trek FX3 commuter bike"
        maxLength={80}
        value={data.title}
        onChange={(e) => onChange({ title: e.target.value })}
      />
      <div className="grid grid-cols-2 gap-4">
        <MultiCombobox
          label="Category"
          options={CATEGORY_OPTIONS}
          placeholder="Select..."
          value={data.categories}
          onChange={(v) => onChange({ categories: v })}
        />
        <Select value={data.condition || undefined} onValueChange={(v) => onChange({ condition: v })}>
          <SelectTrigger label="Condition">
            <SelectValue placeholder="Select..." />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(CONDITION_LABELS).map(([val, label]) => (
              <SelectItem key={val} value={val}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Textarea
        label="Description"
        rows={5}
        placeholder="Describe the item — condition, dimensions, what's included, why you're selling."
        value={data.description}
        onChange={(e) => onChange({ description: e.target.value })}
      />
    </div>
  );
}

// ─── Step 3 — Price & pickup ──────────────────────────────────────────────────

function PriceAndPickup({
  data,
  onChange,
}: {
  data: { price: string; obo: boolean; pickup: string };
  onChange: (patch: Partial<typeof data>) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="w-36">
        <Input
          label="Price"
          inputMode="numeric"
          pattern="[0-9]*"
          placeholder="0"
          value={data.price}
          onChange={(e) => onChange({ price: e.target.value.replace(/[^0-9.]/g, "") })}
          leftIcon={<span className="font-bold text-[#333]">$</span>}
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-bold text-base leading-6 text-[#333]" style={{ fontFamily: "Public Sans" }}>
          Open to offers
        </span>
        <label
          className="flex items-center gap-2.5 text-base font-medium cursor-pointer select-none text-[#333]"
          style={{ fontFamily: "Public Sans" }}
        >
          <Checkbox
            checked={data.obo}
            onCheckedChange={(v) => onChange({ obo: v === true })}
          />
          OBO (or best offer)
        </label>
      </div>

      <div className="space-y-1.5">
        <Input
          label="Pickup area"
          placeholder="e.g. Hawthorne, Portland — no exact address needed"
          value={data.pickup}
          onChange={(e) => onChange({ pickup: e.target.value })}
        />
        <p className="text-xs text-[#888] font-medium pl-1" style={{ fontFamily: "Public Sans" }}>
          Use a neighborhood or intersection. Your exact address stays private until you share it in messages.
        </p>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SellPage() {
  const [step, setStep]     = useState<Step>(1);
  const [photos, setPhotos] = useState<File[]>([]);
  const [details, setDetails] = useState({ title: "", categories: [] as string[], condition: "", description: "" });
  const [pricing, setPricing] = useState({ price: "", obo: false, pickup: "" });

  const canProceedStep1 = photos.length > 0;
  const canProceedStep2 = details.title.trim().length > 0 && details.categories.length > 0 && !!details.condition;
  const canProceedStep3 = pricing.price.trim().length > 0 && pricing.pickup.trim().length > 0;
  const canProceed = step === 1 ? canProceedStep1 : step === 2 ? canProceedStep2 : canProceedStep3;

  const stepTitles: Record<Step, string> = {
    1: "Add photos",
    2: "Describe your item",
    3: "Set your price",
  };

  const stepSubtitles: Record<Step, string> = {
    1: "Great photos are the #1 thing that gets items sold.",
    2: "Tell buyers what you're selling and what to expect.",
    3: "Choose a price and let buyers know where to pick it up.",
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-black text-[#333]" style={{ fontFamily: "Public Sans" }}>
          {stepTitles[step]}
        </h1>
        <p className="text-[#888] text-base mt-1 font-medium" style={{ fontFamily: "Public Sans" }}>
          {stepSubtitles[step]}
        </p>
      </div>

      {/* Progress */}
      <ProgressBar current={step} />

      {/* Step content */}
      {step === 1 && <PhotoUpload photos={photos} onChange={setPhotos} />}
      {step === 2 && <ItemDetails data={details} onChange={(p) => setDetails((d) => ({ ...d, ...p }))} />}
      {step === 3 && <PriceAndPickup data={pricing} onChange={(p) => setPricing((d) => ({ ...d, ...p }))} />}

      {/* Navigation */}
      <div className="mt-6 flex flex-col items-center">
        {step === 1 && !canProceedStep1 && (
          <p className="text-xs text-[#aaa] font-medium mb-6" style={{ fontFamily: "Public Sans" }}>
            At least one photo is required to continue.
          </p>
        )}

        <div className={`flex items-center w-full ${step === 1 ? "justify-center" : "justify-between"}`}>
          {step > 1 && (
            <HulibButton
              color="black"
              variant="outline"
              size="lg"
              onClick={() => setStep((s) => (s - 1) as Step)}
            >
              ← Back
            </HulibButton>
          )}

          {step < 3 ? (
            canProceed ? (
              <HulibButton
                color="purple"
                size="lg"
                onClick={() => setStep((s) => (s + 1) as Step)}
              >
                Continue →
              </HulibButton>
            ) : (
              <HulibButton
                color="black"
                variant="outline"
                size="lg"
                disabled
              >
                Continue →
              </HulibButton>
            )
          ) : (
            <HulibButton
              type="submit"
              color="purple"
              size="lg"
              onClick={() => alert("Listing posted! (mock)")}
            >
              Post listing
            </HulibButton>
          )}
        </div>
      </div>
    </div>
  );
}
