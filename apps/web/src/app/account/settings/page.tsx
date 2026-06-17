"use client";
import { useState, useRef, useEffect } from "react";
import { User, Bell, Lock, Shield, Trash2, Phone, MapPin, Eye, ChevronRight, Check, AlertTriangle, SlidersHorizontal } from "lucide-react";
import { HulibButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES } from "@/lib/mock-data";

const LS_CATEGORY_PREFS = "hb_category_prefs";

// ─── Types ────────────────────────────────────────────────────────────────────

type Section = "profile" | "contact" | "notifications" | "privacy" | "preferences" | "security" | "danger";

// ─── Mock user data ───────────────────────────────────────────────────────────

const MOCK_USER = {
  displayName: "Mireau",
  fullName: "Mireau K.",
  bio: "Portland local. I sell what I no longer need and buy what others no longer want.",
  location: "Division St, Portland",
  email: "geoffrey.karr@gmail.com",
  phone: "",
  phoneVerified: false,
  emailVerified: true,
  avatarUrl: null as string | null,
  memberSince: "2023",
};

// ─── Sidebar nav ─────────────────────────────────────────────────────────────

const NAV: { id: Section; label: string; icon: React.ReactNode }[] = [
  { id: "profile",       label: "Profile",                icon: <User size={15} /> },
  { id: "contact",       label: "Contact & Verification", icon: <Phone size={15} /> },
  { id: "preferences",   label: "Preferences",            icon: <SlidersHorizontal size={15} /> },
  { id: "notifications", label: "Notifications",          icon: <Bell size={15} /> },
  { id: "privacy",       label: "Privacy",                icon: <Eye size={15} /> },
  { id: "security",      label: "Security",               icon: <Lock size={15} /> },
  { id: "danger",        label: "Danger Zone",            icon: <Trash2 size={15} /> },
];

// ─── Save bar ─────────────────────────────────────────────────────────────────

function SaveBar({ onSave, saved, disabled }: { onSave: () => void; saved: boolean; disabled: boolean }) {
  return (
    <div className="flex flex-col items-center gap-2 pt-6 mt-6 border-t-2 border-[#eee]">
      {disabled ? (
        <HulibButton color="black" variant="outline" size="sm" disabled className="h-[46px]">
          Save changes
        </HulibButton>
      ) : (
        <HulibButton color="purple" size="sm" onClick={onSave} className="h-[46px]">
          Save changes
        </HulibButton>
      )}
      {saved && (
        <span className="flex items-center gap-1.5 text-sm text-green-600 font-medium" style={{ fontFamily: "Public Sans" }}>
          <Check className="size-4" /> Saved
        </span>
      )}
    </div>
  );
}

// ─── Section header ───────────────────────────────────────────────────────────

function SectionHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-black text-[#333]" style={{ fontFamily: "Public Sans" }}>{title}</h2>
      {description && <p className="text-sm text-[#888] mt-1 font-medium" style={{ fontFamily: "Public Sans" }}>{description}</p>}
    </div>
  );
}

// ─── Toggle row ───────────────────────────────────────────────────────────────

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-start gap-3 cursor-pointer group">
      <Checkbox
        checked={checked}
        onCheckedChange={(v) => onChange(v === true)}
        className="mt-0.5"
      />
      <div>
        <p className="text-sm font-bold text-[#333] group-hover:text-[#9900ff] transition-colors" style={{ fontFamily: "Public Sans" }}>{label}</p>
        {description && <p className="text-xs text-[#888] mt-0.5 font-medium" style={{ fontFamily: "Public Sans" }}>{description}</p>}
      </div>
    </label>
  );
}

// ─── Sections ─────────────────────────────────────────────────────────────────

function ProfileSection() {
  const INITIAL = {
    displayName: MOCK_USER.displayName,
    fullName: MOCK_USER.fullName,
    bio: MOCK_USER.bio,
    location: MOCK_USER.location,
  };
  const savedRef = useRef(INITIAL);
  const [form, setForm] = useState(INITIAL);
  const [saved, setSaved] = useState(false);

  const isDirty = JSON.stringify(form) !== JSON.stringify(savedRef.current);

  function save() {
    savedRef.current = { ...form };
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div>
      <SectionHeader
        title="Profile"
        description="This is what other buyers and sellers see on your public profile."
      />

      {/* Avatar */}
      <div className="flex items-center gap-5 mb-8">
        <div className="w-20 h-20 rounded-full bg-[#9900ff] flex items-center justify-center shrink-0">
          <span className="text-white text-2xl font-black" style={{ fontFamily: "Public Sans" }}>
            {form.displayName.slice(0, 2).toUpperCase()}
          </span>
        </div>
        <div>
          <div style={{ marginTop: "4px" }}>
            <HulibButton color="black" variant="outline" size="sm">Change photo</HulibButton>
          </div>
          <p className="text-xs text-[#aaa] mt-4 font-medium" style={{ fontFamily: "Public Sans" }}>JPG or PNG · max 5 MB</p>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Display name"
            value={form.displayName}
            onChange={(e) => setForm((f) => ({ ...f, displayName: e.target.value }))}
            placeholder="e.g. Mireau"
          />
          <Input
            label="Full name"
            value={form.fullName}
            onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
            placeholder="e.g. Mireau K."
          />
        </div>

        <Textarea
          label="Bio"
          rows={3}
          value={form.bio}
          onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
          placeholder="Tell buyers a little about yourself…"
        />

        <div>
          <Input
            label="General location"
            value={form.location}
            onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
            placeholder="e.g. Hawthorne, Portland"
            leftIcon={<MapPin className="size-4 text-[#aaa]" />}
          />
          <p className="text-xs text-[#aaa] mt-2 pl-1 font-medium" style={{ fontFamily: "Public Sans" }}>
            Used to show buyers roughly where you are. Never your exact address.
          </p>
        </div>
      </div>

      <SaveBar onSave={save} saved={saved} disabled={!isDirty} />
    </div>
  );
}

function ContactSection() {
  const [phone, setPhone] = useState(MOCK_USER.phone);
  const [codeSent, setCodeSent] = useState(false);
  const [code, setCode] = useState("");
  const savedPhoneRef = useRef(MOCK_USER.phone);
  const [saved, setSaved] = useState(false);

  const isDirty = phone !== savedPhoneRef.current;

  function save() {
    savedPhoneRef.current = phone;
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div>
      <SectionHeader
        title="Contact & Verification"
        description="Verified accounts build more trust with buyers and sellers."
      />

      <div className="flex flex-col gap-6">
        {/* Email */}
        <div className="flex flex-col gap-2">
          <label className="font-bold text-base text-[#333]" style={{ fontFamily: "Public Sans" }}>Email address</label>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-14 flex items-center px-4 bg-[#f5f5f5] border-3 border-[#ddd] rounded-2xl">
              <span className="text-base font-medium text-[#888]" style={{ fontFamily: "Public Sans" }}>{MOCK_USER.email}</span>
            </div>
            <Badge variant="outline" className="shrink-0 border-green-500 text-green-600 font-bold">
              <Check className="size-3 mr-1" /> Verified
            </Badge>
          </div>
          <p className="text-xs text-[#aaa] pl-1 font-medium" style={{ fontFamily: "Public Sans" }}>
            To change your email address, contact support.
          </p>
        </div>

        <Separator className="bg-[#eee]" />

        {/* Phone */}
        <div className="flex flex-col gap-3">
          <label className="font-bold text-base text-[#333]" style={{ fontFamily: "Public Sans" }}>Phone number</label>
          <div className="flex gap-3 items-start">
            <Input
              placeholder="+1 (503) 555-0100"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <HulibButton
              color="black"
              variant="outline"
              size="sm"
              onClick={() => setCodeSent(true)}
              disabled={!phone}
              className="shrink-0 h-[48px]"
            >
              {codeSent ? "Resend code" : "Send code"}
            </HulibButton>
          </div>

          {codeSent && (
            <div className="flex gap-3 items-end">
              <Input
                label="Verification code"
                placeholder="6-digit code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                maxLength={6}
              />
              <HulibButton color="purple" size="sm" disabled={code.length < 6}>Verify</HulibButton>
            </div>
          )}

          <p className="text-xs text-[#aaa] pl-1 font-medium" style={{ fontFamily: "Public Sans" }}>
            Your phone number is never shown publicly. Used only for account verification.
          </p>
        </div>

        <Separator className="bg-[#eee]" />

        {/* Verified badge info */}
        <div className="rounded-2xl border-3 border-[#ddd] p-5 flex items-start gap-4 bg-[#fafafa]">
          <Shield className="size-6 text-[#9900ff] shrink-0 mt-0.5" />
          <div>
            <p className="font-black text-sm text-[#333]" style={{ fontFamily: "Public Sans" }}>Verified seller badge</p>
            <p className="text-xs text-[#888] mt-1 leading-relaxed font-medium" style={{ fontFamily: "Public Sans" }}>
              Verify your phone number to earn a verified badge on your profile and listings. Verified sellers get significantly more responses from buyers.
            </p>
          </div>
        </div>
      </div>

      <SaveBar onSave={save} saved={saved} disabled={!isDirty} />
    </div>
  );
}

function NotificationsSection() {
  const INITIAL = {
    newMessage: true,
    listingExpiring: true,
    savedSearchAlert: true,
    priceDrops: false,
  };
  const savedRef = useRef(INITIAL);
  const [prefs, setPrefs] = useState(INITIAL);
  const [saved, setSaved] = useState(false);

  const isDirty = JSON.stringify(prefs) !== JSON.stringify(savedRef.current);
  const toggle = (key: keyof typeof prefs) => setPrefs((p) => ({ ...p, [key]: !p[key] }));

  function save() {
    savedRef.current = { ...prefs };
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div>
      <SectionHeader title="Notifications" description="Choose what you hear about and how." />

      <div className="flex flex-col gap-8">
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-[#bbb] mb-4" style={{ fontFamily: "Public Sans" }}>Messages</p>
          <div className="flex flex-col gap-4">
            <ToggleRow label="New message" description="When a buyer or seller sends you a message." checked={prefs.newMessage} onChange={() => toggle("newMessage")} />
          </div>
        </div>

        <Separator className="bg-[#eee]" />

        <div>
          <p className="text-xs font-black uppercase tracking-widest text-[#bbb] mb-4" style={{ fontFamily: "Public Sans" }}>Your Listings</p>
          <div className="flex flex-col gap-4">
            <ToggleRow label="Listing expiring soon" description="A reminder before your listing auto-expires after 60 days." checked={prefs.listingExpiring} onChange={() => toggle("listingExpiring")} />
          </div>
        </div>

        <Separator className="bg-[#eee]" />

        <div>
          <p className="text-xs font-black uppercase tracking-widest text-[#bbb] mb-4" style={{ fontFamily: "Public Sans" }}>Browse & Discovery</p>
          <div className="flex flex-col gap-4">
            <ToggleRow label="Saved search alerts" description="New listings that match searches you've saved." checked={prefs.savedSearchAlert} onChange={() => toggle("savedSearchAlert")} />
            <ToggleRow label="Price drops" description="When a saved item drops in price." checked={prefs.priceDrops} onChange={() => toggle("priceDrops")} />
          </div>
        </div>
      </div>

      <SaveBar onSave={save} saved={saved} disabled={!isDirty} />
    </div>
  );
}

function PrivacySection() {
  const INITIAL = {
    profilePublic: true,
    showLocationOnProfile: true,
    indexBySearchEngines: true,
  };
  const savedRef = useRef(INITIAL);
  const [prefs, setPrefs] = useState(INITIAL);
  const [saved, setSaved] = useState(false);

  const isDirty = JSON.stringify(prefs) !== JSON.stringify(savedRef.current);
  const toggle = (key: keyof typeof prefs) => setPrefs((p) => ({ ...p, [key]: !p[key] }));

  function save() {
    savedRef.current = { ...prefs };
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div>
      <SectionHeader title="Privacy" description="Control what others can see and how your account can be found." />

      <div className="flex flex-col gap-8">
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-[#bbb] mb-4" style={{ fontFamily: "Public Sans" }}>Profile Visibility</p>
          <div className="flex flex-col gap-4">
            <ToggleRow label="Public profile" description="Allow anyone to view your profile page. Turning this off hides your profile but your active listings remain visible." checked={prefs.profilePublic} onChange={() => toggle("profilePublic")} />
            <ToggleRow label="Show neighborhood on profile" description="Display your general area (e.g. 'Division St, Portland') on your public profile." checked={prefs.showLocationOnProfile} onChange={() => toggle("showLocationOnProfile")} />
          </div>
        </div>

        <Separator className="bg-[#eee]" />

        <div>
          <p className="text-xs font-black uppercase tracking-widest text-[#bbb] mb-4" style={{ fontFamily: "Public Sans" }}>Discoverability</p>
          <div className="flex flex-col gap-4">
            <ToggleRow label="Allow search engine indexing" description="Let Google and other search engines index your public profile and listings." checked={prefs.indexBySearchEngines} onChange={() => toggle("indexBySearchEngines")} />
          </div>
        </div>
      </div>

      <SaveBar onSave={save} saved={saved} disabled={!isDirty} />
    </div>
  );
}

function OptionPill<T extends string>({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-4 py-2 rounded-xl text-sm font-bold transition-colors"
      style={{
        fontFamily: "Public Sans",
        border: active ? "3px solid #9900ff" : "3px solid #ddd",
        background: active ? "#f5e6ff" : "white",
        color: active ? "#9900ff" : "#555",
        boxShadow: active ? "0 3px 0 0 #9900ff" : "0 3px 0 0 #ddd",
      }}
    >
      {label}
    </button>
  );
}

function PreferencesSection() {
  const INITIAL = {
    searchRadius: "10",
    theme: "system" as "light" | "dark" | "system",
  };
  const savedRef = useRef(INITIAL);
  const [prefs, setPrefs] = useState(INITIAL);

  // Category interests — persisted to localStorage so listings page can read them
  const [categoryInterests, setCategoryInterests] = useState<string[]>([]);
  const savedCatsRef = useRef<string[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LS_CATEGORY_PREFS);
      if (stored) {
        const parsed: string[] = JSON.parse(stored);
        setCategoryInterests(parsed);
        savedCatsRef.current = parsed;
      }
    } catch {}
  }, []);

  const isDirty =
    JSON.stringify(prefs) !== JSON.stringify(savedRef.current) ||
    JSON.stringify(categoryInterests) !== JSON.stringify(savedCatsRef.current);

  function save() {
    savedRef.current = { ...prefs };
    savedCatsRef.current = [...categoryInterests];
    try { localStorage.setItem(LS_CATEGORY_PREFS, JSON.stringify(categoryInterests)); } catch {}
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function toggleCategory(cat: string) {
    setCategoryInterests((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }

  const RADIUS_OPTIONS = [
    { value: "5",  label: "5 mi" },
    { value: "10", label: "10 mi" },
    { value: "25", label: "25 mi" },
    { value: "50", label: "50 mi" },
  ];

  const THEME_OPTIONS = [
    { value: "light",  label: "Light" },
    { value: "dark",   label: "Dark" },
    { value: "system", label: "System" },
  ];

  return (
    <div>
      <SectionHeader
        title="Preferences"
        description="Customize how Hulib Bazaar works for you."
      />

      <div className="flex flex-col gap-8">

        {/* Location & Search */}
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-[#bbb] mb-5" style={{ fontFamily: "Public Sans" }}>Location & Search</p>
          <div className="flex flex-col gap-2">
            <label className="font-bold text-base text-[#333]" style={{ fontFamily: "Public Sans" }}>Default search radius</label>
            <p className="text-xs text-[#888] font-medium" style={{ fontFamily: "Public Sans" }}>How far out to look when browsing listings near you.</p>
            <div className="flex gap-2 flex-wrap mt-1">
              {RADIUS_OPTIONS.map((opt) => (
                <OptionPill
                  key={opt.value}
                  label={opt.label}
                  active={prefs.searchRadius === opt.value}
                  onClick={() => setPrefs((p) => ({ ...p, searchRadius: opt.value }))}
                />
              ))}
            </div>
          </div>
        </div>

        <Separator className="bg-[#eee]" />

        {/* Category interests */}
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-[#bbb] mb-5" style={{ fontFamily: "Public Sans" }}>Category Interests</p>
          <div className="flex flex-col gap-2">
            <label className="font-bold text-base text-[#333]" style={{ fontFamily: "Public Sans" }}>Preferred categories</label>
            <p className="text-xs text-[#888] font-medium" style={{ fontFamily: "Public Sans" }}>
              Select the categories you care about. A "My categories" filter will appear on the browse page when at least one is chosen.
            </p>
            <div className="flex gap-2 flex-wrap mt-2">
              {CATEGORIES.map((cat) => (
                <OptionPill
                  key={cat}
                  label={cat}
                  active={categoryInterests.includes(cat)}
                  onClick={() => toggleCategory(cat)}
                />
              ))}
            </div>
            {categoryInterests.length > 0 && (
              <button
                type="button"
                onClick={() => setCategoryInterests([])}
                className="self-start text-xs font-bold text-[#bbb] hover:text-[#9900ff] transition-colors mt-1"
                style={{ fontFamily: "Public Sans" }}
              >
                Clear all
              </button>
            )}
          </div>
        </div>

        <Separator className="bg-[#eee]" />

        {/* Appearance */}
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-[#bbb] mb-5" style={{ fontFamily: "Public Sans" }}>Appearance</p>
          <div className="flex flex-col gap-2">
            <label className="font-bold text-base text-[#333]" style={{ fontFamily: "Public Sans" }}>Theme</label>
            <div className="flex gap-2 flex-wrap mt-1">
              {THEME_OPTIONS.map((opt) => (
                <OptionPill
                  key={opt.value}
                  label={opt.label}
                  active={prefs.theme === opt.value}
                  onClick={() => setPrefs((p) => ({ ...p, theme: opt.value as typeof prefs.theme }))}
                />
              ))}
            </div>
          </div>
        </div>

      </div>

      <SaveBar onSave={save} saved={saved} disabled={!isDirty} />
    </div>
  );
}

function SecuritySection() {
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [saved, setSaved] = useState(false);

  const sessions = [
    { device: "MacBook Pro — Chrome", location: "Portland, OR", last: "Active now", current: true },
    { device: "iPhone 15 — Safari",   location: "Portland, OR", last: "2 hours ago",  current: false },
    { device: "iPad — Safari",         location: "Portland, OR", last: "3 days ago",   current: false },
  ];

  function save() {
    setSaved(true);
    setShowPasswordForm(false);
    setPw({ current: "", next: "", confirm: "" });
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div>
      <SectionHeader title="Security" description="Manage your password and active sessions." />

      <div className="flex flex-col gap-8">
        {/* Password */}
        <div>
          <div className="flex items-center gap-8 mb-4">
            <div>
              <p className="font-black text-sm text-[#333]" style={{ fontFamily: "Public Sans" }}>Password</p>
              <p className="text-xs text-[#888] mt-0.5 font-medium" style={{ fontFamily: "Public Sans" }}>Last changed: never</p>
            </div>
            <HulibButton color="black" variant="outline" size="sm" onClick={() => setShowPasswordForm(!showPasswordForm)}>
              {showPasswordForm ? "Cancel" : "Change password"}
            </HulibButton>
          </div>

          {showPasswordForm && (
            <div className="flex flex-col gap-4 p-5 border-3 border-[#ddd] rounded-2xl bg-[#fafafa]">
              <Input label="Current password" type="password" value={pw.current} onChange={(e) => setPw((p) => ({ ...p, current: e.target.value }))} />
              <Input label="New password" type="password" value={pw.next} onChange={(e) => setPw((p) => ({ ...p, next: e.target.value }))} />
              <Input label="Confirm new password" type="password" value={pw.confirm} onChange={(e) => setPw((p) => ({ ...p, confirm: e.target.value }))} />
              <div className="flex justify-center">
                <HulibButton
                  color="purple"
                  size="sm"
                  onClick={save}
                  disabled={!pw.current || !pw.next || pw.next !== pw.confirm}
                >
                  Update password
                </HulibButton>
              </div>
            </div>
          )}
          {saved && (
            <p className="text-sm text-green-600 font-bold flex items-center gap-1.5 mt-2" style={{ fontFamily: "Public Sans" }}>
              <Check className="size-4" /> Password updated.
            </p>
          )}
        </div>

        <Separator className="bg-[#eee]" />

        {/* Active sessions */}
        <div>
          <p className="font-black text-sm text-[#333] mb-4" style={{ fontFamily: "Public Sans" }}>Active sessions</p>
          <div className="border-3 border-[#333] rounded-2xl overflow-hidden">
            {sessions.map((s, i) => (
              <div key={i} className={`flex items-center gap-4 px-5 py-4 ${i < sessions.length - 1 ? "border-b-2 border-[#eee]" : ""}`}>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-[#333] flex items-center gap-2" style={{ fontFamily: "Public Sans" }}>
                    {s.device}
                    {s.current && <Badge variant="outline" className="text-[10px] border-[#9900ff] text-[#9900ff] font-black">This device</Badge>}
                  </p>
                  <p className="text-xs text-[#888] mt-0.5 font-medium" style={{ fontFamily: "Public Sans" }}>{s.location} · {s.last}</p>
                </div>
                {!s.current && (
                  <button className="text-xs font-bold text-[#aaa] hover:text-red-500 transition-colors shrink-0" style={{ fontFamily: "Public Sans" }}>
                    Sign out
                  </button>
                )}
              </div>
            ))}
          </div>
          <button className="text-xs font-bold text-[#aaa] hover:text-red-500 transition-colors mt-3 ml-1" style={{ fontFamily: "Public Sans" }}>
            Sign out all other sessions
          </button>
        </div>
      </div>
    </div>
  );
}

function DangerSection() {
  const [confirmDeactivate, setConfirmDeactivate] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteInput, setDeleteInput] = useState("");

  return (
    <div>
      <SectionHeader title="Danger Zone" description="Please read carefully before proceeding." />

      <div className="flex flex-col gap-5">
        {/* Deactivate */}
        <div className="border-3 border-[#ddd] rounded-2xl p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-black text-sm text-[#333]" style={{ fontFamily: "Public Sans" }}>Deactivate account</p>
              <p className="text-xs text-[#888] mt-1 font-medium leading-relaxed" style={{ fontFamily: "Public Sans" }}>
                Your profile and listings will be hidden. Your data is preserved and you can reactivate any time by logging back in.
              </p>
            </div>
            <HulibButton color="black" variant="outline" size="sm" onClick={() => setConfirmDeactivate(!confirmDeactivate)}>
              Deactivate
            </HulibButton>
          </div>
          {confirmDeactivate && (
            <div className="mt-4 pt-4 border-t-2 border-[#eee] flex items-center justify-between">
              <p className="text-sm font-bold text-[#555]" style={{ fontFamily: "Public Sans" }}>Are you sure? This will hide all your listings.</p>
              <div className="flex gap-2">
                <HulibButton color="black" variant="outline" size="sm" onClick={() => setConfirmDeactivate(false)}>Cancel</HulibButton>
                <HulibButton color="black" size="sm">Yes, deactivate</HulibButton>
              </div>
            </div>
          )}
        </div>

        {/* Delete */}
        <div className="border-3 border-red-200 rounded-2xl p-5 bg-red-50/50">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-black text-sm text-red-600 flex items-center gap-1.5" style={{ fontFamily: "Public Sans" }}>
                <AlertTriangle className="size-4" /> Delete account permanently
              </p>
              <p className="text-xs text-[#888] mt-1 font-medium leading-relaxed" style={{ fontFamily: "Public Sans" }}>
                All your data — listings, messages, and reviews — will be permanently erased. This cannot be undone.
              </p>
            </div>
            <button
              className="shrink-0 text-sm font-bold text-red-500 hover:text-red-700 transition-colors border-2 border-red-300 hover:border-red-500 rounded-xl px-4 py-2"
              style={{ fontFamily: "Public Sans" }}
              onClick={() => setConfirmDelete(!confirmDelete)}
            >
              Delete account
            </button>
          </div>
          {confirmDelete && (
            <div className="mt-4 pt-4 border-t border-red-200 flex flex-col gap-3">
              <p className="text-sm font-bold text-red-600" style={{ fontFamily: "Public Sans" }}>
                Type <span className="font-black">DELETE</span> to confirm:
              </p>
              <div className="flex gap-2">
                <Input placeholder="DELETE" value={deleteInput} onChange={(e) => setDeleteInput(e.target.value)} />
                <HulibButton color="black" size="sm" disabled={deleteInput !== "DELETE"} onClick={() => alert("Account deleted (mock)")}>
                  Confirm delete
                </HulibButton>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const SECTION_COMPONENTS: Record<Section, React.ReactNode> = {
  profile:       <ProfileSection />,
  contact:       <ContactSection />,
  notifications: <NotificationsSection />,
  privacy:       <PrivacySection />,
  preferences:   <PreferencesSection />,
  security:      <SecuritySection />,
  danger:        <DangerSection />,
};

export default function AccountSettingsPage() {
  const [active, setActive] = useState<Section>("profile");

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-black text-[#333]" style={{ fontFamily: "Public Sans" }}>Account settings</h1>
        <p className="text-[#888] text-base mt-1 font-medium" style={{ fontFamily: "Public Sans" }}>
          Manage your profile, notifications, and security.
        </p>
      </div>

      <div className="flex gap-10 items-start">

        {/* Sidebar */}
        <nav
          className="shrink-0 sticky top-28"
          style={{ width: "272px" }}
        >
          <ul
            className="flex flex-col gap-1 border-3 border-[#333] rounded-2xl p-2"
            style={{ boxShadow: "0 6px 0 0 #000" }}
          >
            {NAV.map(({ id, label, icon }) => {
              const isActive = active === id;
              const isDanger = id === "danger";
              return (
                <li key={id}>
                  <button
                    onClick={() => setActive(id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-colors text-left ${
                      isActive
                        ? isDanger
                          ? "bg-red-50 text-red-600"
                          : "bg-[#9900ff]/8 text-[#9900ff]"
                        : isDanger
                          ? "text-red-400 hover:bg-red-50 hover:text-red-600"
                          : "text-[#555] hover:bg-[#f5f5f5] hover:text-[#333]"
                    }`}
                    style={{ fontFamily: "Public Sans" }}
                  >
                    <span className={`shrink-0 ${isActive ? (isDanger ? "text-red-500" : "text-[#9900ff]") : "text-[#aaa]"}`}>
                      {icon}
                    </span>
                    <span className="flex-1 whitespace-nowrap">{label}</span>
                    {isActive && (
                      <ChevronRight
                        size={16}
                        strokeWidth={2.5}
                        className="shrink-0"
                        style={{ color: isDanger ? "rgb(239 68 68)" : "#9900ff" }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Content */}
        <div className="flex-1 min-w-0 py-2 px-4">
          {SECTION_COMPONENTS[active]}
        </div>

      </div>
    </div>
  );
}
