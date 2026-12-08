"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, FileText, Plane, ShieldCheck, X } from "lucide-react";
import {
  AppleMark,
  FlightPlaneIcon,
  JapanFlagIcon,
  NorwayFlagIcon,
  UsaFlagIcon,
} from "@/components/BrandIcons";
import type { TripCountdownItem } from "@/lib/capsule-data";

export type ActiveModal =
  | { type: "download" }
  | { type: "login" }
  | { type: "add" }
  | { type: "live"; trip: TripCountdownItem }
  | { type: "trip"; trip: TripCountdownItem }
  | null;

interface InteractiveModalsProps {
  modal: ActiveModal;
  onClose: () => void;
  onTripCreated: (trip: TripCountdownItem) => void;
}

function TripFlag({ flag }: { flag: TripCountdownItem["flag"] }) {
  if (flag === "norway") return <NorwayFlagIcon className="h-6 w-9 rounded-[4px]" />;
  if (flag === "japan") return <JapanFlagIcon className="h-6 w-9 rounded-[4px]" />;
  return <UsaFlagIcon className="h-6 w-9 rounded-[4px]" />;
}

export function InteractiveModals({
  modal,
  onClose,
  onTripCreated,
}: InteractiveModalsProps) {
  const [email, setEmail] = useState("");
  const [loginSent, setLoginSent] = useState(false);

  const [country, setCountry] = useState("Japan");
  const [flightCode, setFlightCode] = useState("NH212");
  const [origin, setOrigin] = useState("San Francisco");
  const [destination, setDestination] = useState("Tokyo");
  const [daysLeft, setDaysLeft] = useState("14");
  const [addConfirmed, setAddConfirmed] = useState(false);

  useEffect(() => {
    if (!modal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [modal, onClose]);

  if (!modal) return null;

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoginSent(true);
  };

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsedDays = Math.max(1, Math.min(365, Number.parseInt(daysLeft, 10) || 14));
    const normalizedCountry = country.trim() || "Japan";
    const flag: TripCountdownItem["flag"] = normalizedCountry
      .toLowerCase()
      .includes("norway")
      ? "norway"
      : normalizedCountry.toLowerCase().includes("usa")
        ? "usa"
        : "japan";

    onTripCreated({
      id: `custom-${Date.now()}`,
      country: normalizedCountry,
      flag,
      daysLeft: parsedDays,
      departureDate: "Sat, 22 Jan",
      flightCode: flightCode.trim().toUpperCase() || "NH212",
      bookingRef: `#${(flightCode.trim().toUpperCase() || "NH212").slice(0, 2)}492810`,
      origin: origin.trim() || "San Francisco",
      originCode: (origin.trim() || "SFO").slice(0, 3).toUpperCase(),
      destination: destination.trim() || "Tokyo",
      destinationCode: (destination.trim() || "HND").slice(0, 3).toUpperCase(),
      departureTime: "10:15am",
      arrivalTime: "2:40pm",
      gate: "G12",
      terminal: "Terminal 1",
      seat: "11A",
      status: "Scheduled",
      documents: [
        `Boarding Pass · ${flightCode.trim().toUpperCase() || "NH212"}`,
        "Hotel Booking Confirmation",
        "Passport Copy (Offline)",
      ],
    });
    setAddConfirmed(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Capsule dialog"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setLoginSent(false);
          setAddConfirmed(false);
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#032148]/55 p-4 backdrop-blur-sm overscroll-contain"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-white/60 bg-white p-6 text-[#0B0D12] shadow-[0_32px_72px_-16px_rgba(3,40,94,0.45)]">
        <button
          type="button"
          onClick={() => {
            setLoginSent(false);
            setAddConfirmed(false);
            onClose();
          }}
          aria-label="Close dialog"
          className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F1F5FA] text-[#475569] transition-[background-color,color] duration-150 hover:bg-[#E3EDF8] hover:text-[#0B0D12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0374DA]"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>

        {modal.type === "download" && (
          <div className="pt-2">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0374DA] text-white shadow-sm">
              <AppleMark className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-[#0B0D12]">
              Get Capsule for iOS
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C6678]">
              Keep boarding passes, hotel confirmations, and offline passport copies in one
              native iPhone app. Supports iOS 17+, Lock Screen Live Activities, and iCloud sync.
            </p>
            <div className="mt-5 rounded-2xl bg-[#F2F7FE] p-4">
              <div className="flex items-center justify-between text-xs font-medium text-[#0361B8]">
                <span>App Store · Travel</span>
                <span className="tabular-nums">v2.4 · 18 MB</span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-[#0B0D12]">
                Free to start · No account required for offline documents
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href="#pricing"
                onClick={onClose}
                className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#0B0D12] px-5 text-sm font-medium text-white transition-[background-color] duration-150 hover:bg-[#1E222B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0374DA] focus-visible:ring-offset-2"
              >
                <AppleMark className="h-4 w-4" />
                <span>Compare Plans</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#DCE5F0] px-5 text-sm font-medium text-[#0B0D12] transition-[background-color] duration-150 hover:bg-[#F5F9FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0374DA]"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {modal.type === "login" && (
          <div className="pt-2">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#0B0D12]">
              Log in to Capsule
            </h2>
            <p className="mt-1.5 text-sm text-[#5C6678]">
              Receive a one-time sign-in link to access your synced trips and documents.
            </p>

            {loginSent ? (
              <div
                aria-live="polite"
                className="mt-5 rounded-2xl border border-[#CBEFD8] bg-[#F2FBF5] p-4"
              >
                <div className="flex items-center gap-2 text-sm font-medium text-[#166534]">
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                  <span>Sign-in link sent</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#2F6A44]">
                  Check {email} to open your Capsule vault on this device.
                </p>
              </div>
            ) : (
              <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="capsule-email"
                    className="block text-xs font-medium text-[#334155]"
                  >
                    Email address
                  </label>
                  <input
                    id="capsule-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.example…"
                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#D4DFEC] bg-[#F9FBFE] px-3.5 text-sm text-[#0B0D12] placeholder:text-[#94A3B8] focus:border-[#0374DA] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0374DA]/20"
                  />
                </div>
                <button
                  type="submit"
                  className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full bg-[#0B0D12] px-5 text-sm font-medium text-white transition-[background-color] duration-150 hover:bg-[#1E222B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0374DA] focus-visible:ring-offset-2"
                >
                  Send Sign-In Link
                </button>
              </form>
            )}
          </div>
        )}

        {modal.type === "add" && (
          <div className="pt-2">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#0B0D12]">
              Add your stuff
            </h2>
            <p className="mt-1.5 text-sm text-[#5C6678]">
              Create a trip card to preview how Capsule groups your flight, countdown, and files.
            </p>

            {addConfirmed ? (
              <div
                aria-live="polite"
                className="mt-5 rounded-2xl border border-[#CBEFD8] bg-[#F2FBF5] p-4"
              >
                <div className="flex items-center gap-2 text-sm font-medium text-[#166534]">
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                  <span>Trip added to your Trip Vault</span>
                </div>
                <p className="mt-1 text-xs text-[#2F6A44]">
                  Scroll down to the Trip Vault section to inspect your new card and offline files.
                </p>
                <a
                  href="#wallet"
                  onClick={() => {
                    setAddConfirmed(false);
                    onClose();
                  }}
                  className="mt-3 inline-flex min-h-[40px] items-center rounded-full bg-[#0B0D12] px-4 text-xs font-medium text-white"
                >
                  View in Trip Vault
                </a>
              </div>
            ) : (
              <form onSubmit={handleAddSubmit} className="mt-5 space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="trip-country"
                      className="block text-xs font-medium text-[#334155]"
                    >
                      Destination country
                    </label>
                    <input
                      id="trip-country"
                      name="country"
                      type="text"
                      autoComplete="off"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="Japan…"
                      className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D4DFEC] bg-[#F9FBFE] px-3 text-sm text-[#0B0D12] focus:border-[#0374DA] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0374DA]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="trip-flight"
                      className="block text-xs font-medium text-[#334155]"
                    >
                      Flight code
                    </label>
                    <input
                      id="trip-flight"
                      name="flightCode"
                      type="text"
                      autoComplete="off"
                      spellCheck={false}
                      value={flightCode}
                      onChange={(e) => setFlightCode(e.target.value)}
                      placeholder="NH212…"
                      className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D4DFEC] bg-[#F9FBFE] px-3 text-sm uppercase text-[#0B0D12] focus:border-[#0374DA] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0374DA]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="trip-origin"
                      className="block text-xs font-medium text-[#334155]"
                    >
                      Departure city
                    </label>
                    <input
                      id="trip-origin"
                      name="origin"
                      type="text"
                      autoComplete="off"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      placeholder="San Francisco…"
                      className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D4DFEC] bg-[#F9FBFE] px-3 text-sm text-[#0B0D12] focus:border-[#0374DA] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0374DA]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="trip-destination"
                      className="block text-xs font-medium text-[#334155]"
                    >
                      Arrival city
                    </label>
                    <input
                      id="trip-destination"
                      name="destination"
                      type="text"
                      autoComplete="off"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="Tokyo…"
                      className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D4DFEC] bg-[#F9FBFE] px-3 text-sm text-[#0B0D12] focus:border-[#0374DA] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0374DA]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="trip-days"
                    className="block text-xs font-medium text-[#334155]"
                  >
                    Days until departure
                  </label>
                  <input
                    id="trip-days"
                    name="daysLeft"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={365}
                    value={daysLeft}
                    onChange={(e) => setDaysLeft(e.target.value)}
                    className="mt-1 block min-h-[42px] w-full rounded-xl border border-[#D4DFEC] bg-[#F9FBFE] px-3 text-sm tabular-nums text-[#0B0D12] focus:border-[#0374DA] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0374DA]/20"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full bg-[#0B0D12] px-5 text-sm font-medium text-white transition-[background-color] duration-150 hover:bg-[#1E222B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0374DA] focus-visible:ring-offset-2"
                >
                  Save Trip to Vault
                </button>
              </form>
            )}
          </div>
        )}

        {(modal.type === "live" || modal.type === "trip") && (
          <div className="pt-2">
            <div className="flex items-center gap-3">
              <TripFlag flag={modal.trip.flag} />
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-semibold tracking-[-0.03em] text-[#0B0D12]">
                    {modal.trip.origin} to {modal.trip.destination}
                  </h2>
                </div>
                <p className="text-xs text-[#5C6678] tabular-nums">
                  <span translate="no">{modal.trip.flightCode}</span> ·{" "}
                  <span translate="no">{modal.trip.bookingRef}</span> ·{" "}
                  {modal.trip.departureDate}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-[#0B0D12] p-4 text-white">
              <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#55CC7A]">
                  <span className="h-2 w-2 rounded-full bg-[#55CC7A]" />
                  {modal.trip.status}
                </span>
                <span className="tabular-nums">{modal.trip.daysLeft} Days left</span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <div>
                  <span className="block text-2xl font-semibold tracking-[-0.03em] tabular-nums">
                    {modal.trip.originCode}
                  </span>
                  <span className="block text-xs text-[#55CC7A] tabular-nums">
                    {modal.trip.departureTime}
                  </span>
                </div>

                <div className="flex flex-1 items-center gap-2">
                  <span className="h-px flex-1 border-t border-dashed border-white/25" />
                  <FlightPlaneIcon className="h-4 w-4 rotate-90 text-[#268BFF]" />
                  <span className="h-px flex-1 border-t border-dashed border-white/25" />
                </div>

                <div className="text-right">
                  <span className="block text-2xl font-semibold tracking-[-0.03em] tabular-nums">
                    {modal.trip.destinationCode}
                  </span>
                  <span className="block text-xs text-[#79D896] tabular-nums">
                    {modal.trip.arrivalTime}
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-xs">
                <div>
                  <span className="block text-[#8A94A6]">Terminal</span>
                  <span className="mt-0.5 block font-medium">{modal.trip.terminal}</span>
                </div>
                <div>
                  <span className="block text-[#8A94A6]">Gate</span>
                  <span className="mt-0.5 block font-medium tabular-nums">
                    {modal.trip.gate}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[#8A94A6]">Seat</span>
                  <span className="mt-0.5 block font-medium tabular-nums">
                    {modal.trip.seat}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#5C6678]">
                  Stored offline documents
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[#0374DA]">
                  <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
                  Face ID ready
                </span>
              </div>
              <ul className="mt-2.5 space-y-2">
                {modal.trip.documents.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-center gap-2.5 rounded-xl bg-[#F4F8FD] px-3 py-2 text-xs font-medium text-[#1E293B]"
                  >
                    {doc.toLowerCase().includes("boarding") ? (
                      <Plane aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#0374DA]" />
                    ) : (
                      <FileText aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#0374DA]" />
                    )}
                    <span className="truncate">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
