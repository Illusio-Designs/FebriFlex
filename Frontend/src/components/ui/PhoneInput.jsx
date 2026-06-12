"use client";

import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { cn } from "@/lib/cn";
import { Label } from "./Field";

export const COUNTRIES = [
  { code: "in", dial: "+91", name: "India" },
  { code: "us", dial: "+1", name: "United States" },
  { code: "gb", dial: "+44", name: "United Kingdom" },
  { code: "ae", dial: "+971", name: "United Arab Emirates" },
  { code: "sg", dial: "+65", name: "Singapore" },
  { code: "au", dial: "+61", name: "Australia" },
  { code: "ca", dial: "+1", name: "Canada" },
  { code: "de", dial: "+49", name: "Germany" },
  { code: "fr", dial: "+33", name: "France" },
  { code: "nl", dial: "+31", name: "Netherlands" },
  { code: "sa", dial: "+966", name: "Saudi Arabia" },
  { code: "za", dial: "+27", name: "South Africa" },
  { code: "br", dial: "+55", name: "Brazil" },
  { code: "jp", dial: "+81", name: "Japan" },
];

export const dialFor = (code) =>
  (COUNTRIES.find((c) => c.code === code) || COUNTRIES[0]).dial;

export default function PhoneInput({
  label,
  id = "phone",
  country = "in",
  number = "",
  onCountryChange,
  onNumberChange,
  error,
  required,
  placeholder = "00000 00000",
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapRef = useRef(null);

  const selected = COUNTRIES.find((c) => c.code === country) || COUNTRIES[0];

  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const filtered = COUNTRIES.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) || c.dial.includes(query)
  );

  return (
    <div className="w-full" ref={wrapRef}>
      {label && <Label htmlFor={id} required={required}>{label}</Label>}

      <div className="relative">
        <div
          className={cn(
            "flex items-stretch overflow-hidden rounded-2xl border bg-white transition-colors focus-within:border-brand-600 focus-within:ring-2 focus-within:ring-brand-600/15",
            error ? "border-red-400" : "border-line-strong"
          )}
        >
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Select country code"
            aria-expanded={open}
            className="flex shrink-0 items-center gap-2 border-r border-line bg-surface px-3 text-sm font-medium text-ink-soft transition-colors hover:bg-surface-soft"
          >
            <img
              src={`https://flagcdn.com/w40/${selected.code}.png`}
              alt={selected.name}
              width={22}
              height={16}
              className="h-4 w-[22px] rounded-sm object-cover"
            />
            <span>{selected.dial}</span>
            <FiChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
          </button>

          <input
            id={id}
            type="tel"
            inputMode="numeric"
            value={number}
            placeholder={placeholder}
            onChange={(e) => onNumberChange?.(e.target.value.replace(/[^\d\s-]/g, ""))}
            className="min-w-0 flex-1 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:outline-none"
          />
        </div>

        {open && (
          <div className="absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            <input
              className="w-full border-b border-line px-4 py-2.5 text-sm focus:outline-none"
              placeholder="Search country…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
            <ul className="max-h-56 overflow-y-auto py-1">
              {filtered.map((c) => (
                <li key={`${c.code}-${c.dial}`}>
                  <button
                    type="button"
                    onClick={() => {
                      onCountryChange?.(c.code);
                      setOpen(false);
                      setQuery("");
                    }}
                    className={cn(
                      "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-surface",
                      c.code === country && "bg-brand-50"
                    )}
                  >
                    <img src={`https://flagcdn.com/w40/${c.code}.png`} alt="" width={22} height={16} className="h-4 w-[22px] rounded-sm object-cover" />
                    <span className="flex-1 text-ink">{c.name}</span>
                    <span className="text-muted">{c.dial}</span>
                  </button>
                </li>
              ))}
              {filtered.length === 0 && (
                <li className="px-4 py-3 text-center text-sm text-muted">No match</li>
              )}
            </ul>
          </div>
        )}
      </div>

      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}
