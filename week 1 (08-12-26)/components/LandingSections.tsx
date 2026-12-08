"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  FileText,
  Plane,
  Plus,
  ShieldCheck,
} from "lucide-react";
import {
  AppleMark,
  BookingTicketIcon,
  CapsuleLogoMark,
  DocumentPhoneIcon,
  FlightPlaneIcon,
  JapanFlagIcon,
  NorwayFlagIcon,
  UsaFlagIcon,
} from "@/components/BrandIcons";
import {
  FAQ_ITEMS,
  FEATURE_PILLARS,
  PRICING_PLANS,
  type FeatureItem,
  type TripCountdownItem,
} from "@/lib/capsule-data";

interface LandingSectionsProps {
  trips: TripCountdownItem[];
  onDownload: () => void;
  onAddTrip: () => void;
  onCheckLive: (trip: TripCountdownItem) => void;
}

function renderFlag(flag: TripCountdownItem["flag"]) {
  if (flag === "norway") return <NorwayFlagIcon className="h-6 w-9 rounded-[4px]" />;
  if (flag === "japan") return <JapanFlagIcon className="h-6 w-9 rounded-[4px]" />;
  return <UsaFlagIcon className="h-6 w-9 rounded-[4px]" />;
}

function FeatureGlyph({ kind }: { kind: FeatureItem["icon"] }) {
  if (kind === "flight") {
    return (
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F3FF] text-[#0374DA]">
        <FlightPlaneIcon className="h-5 w-5 rotate-[40deg]" />
      </div>
    );
  }
  if (kind === "booking") {
    return (
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F3FF]">
        <BookingTicketIcon className="h-6 w-6" />
      </div>
    );
  }
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F3FF]">
      <DocumentPhoneIcon className="h-6 w-6" />
    </div>
  );
}

export function LandingSections({
  trips,
  onDownload,
  onAddTrip,
  onCheckLive,
}: LandingSectionsProps) {
  const [selectedTripId, setSelectedTripId] = useState<string>(trips[0]?.id ?? "usa");
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeTrip = trips.find((t) => t.id === selectedTripId) ?? trips[0];

  return (
    <div className="bg-[#F6FAFF] text-[#0B0D12]">
      {/* Features Section */}
      <section
        id="features"
        className="mx-auto max-w-[1120px] scroll-mt-12 px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-[#0B0D12] sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
            Flights, bookings, and documents organized before you board
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#526074] sm:text-lg">
            Capsule replaces scattered airline emails, screenshots, and PDF downloads with
            clean trip cards designed for airport speed.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {FEATURE_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col justify-between rounded-[26px] border border-[#DCE8F6] bg-white p-7 shadow-[0_16px_40px_-24px_rgba(3,72,150,0.18)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-24px_rgba(3,72,150,0.26)]"
            >
              <div>
                <FeatureGlyph kind={pillar.icon} />
                <h3 className="mt-6 text-xl font-semibold leading-snug tracking-[-0.025em] text-[#0B0D12]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#526074]">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-8 rounded-2xl bg-[#F4F9FF] px-4 py-3">
                <span className="block text-[11.5px] font-medium text-[#0374DA]">
                  {pillar.detailLabel}
                </span>
                <span className="mt-0.5 block text-[13.5px] font-medium text-[#0B0D12] tabular-nums">
                  {pillar.detailValue}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Trip Vault Showcase */}
      <section
        id="wallet"
        className="mx-auto max-w-[1120px] scroll-mt-12 px-5 py-16 sm:px-8 sm:py-24"
      >
        <div className="overflow-hidden rounded-[32px] border border-[#D4E6FA] bg-gradient-to-b from-[#0474DC] via-[#1387EA] to-[#3B9FF4] p-6 text-white shadow-[0_32px_72px_-24px_rgba(3,74,158,0.42)] sm:p-10 lg:p-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">
                Every trip in one live vault
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/85">
                Switch between upcoming journeys to inspect countdowns, gate assignments, and
                offline travel files.
              </p>
            </div>

            <button
              type="button"
              onClick={onAddTrip}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 self-start rounded-full bg-white px-5 text-sm font-medium text-[#0B0D12] shadow-sm transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-[#F5FAFF] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:self-auto"
            >
              <Plus aria-hidden="true" className="h-4 w-4" />
              <span>Add your stuff</span>
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left selector rail */}
            <div className="flex flex-col gap-3 lg:col-span-5" role="tablist" aria-label="Trips">
              {trips.map((trip) => {
                const isSelected = trip.id === activeTrip.id;
                return (
                  <button
                    key={trip.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedTripId(trip.id)}
                    className={`flex min-h-[76px] w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-[background-color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isSelected
                        ? "border-white/50 bg-white text-[#0B0D12] shadow-[0_18px_36px_-12px_rgba(2,44,102,0.34)]"
                        : "border-white/20 bg-white/12 text-white hover:bg-white/20"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      {renderFlag(trip.flag)}
                      <div className="min-w-0">
                        <span className="block truncate text-base font-semibold tracking-[-0.02em]">
                          {trip.country}
                        </span>
                        <span
                          className={`block truncate text-xs ${
                            isSelected ? "text-[#526074]" : "text-white/80"
                          }`}
                        >
                          {trip.origin} to {trip.destination} · {trip.departureDate}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold tabular-nums ${
                        isSelected
                          ? "bg-[#0B0D12] text-white"
                          : "bg-white/15 text-white"
                      }`}
                    >
                      {trip.daysLeft} Days
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right detailed boarding + files preview */}
            {activeTrip && (
              <div
                role="tabpanel"
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7"
              >
                {/* Obsidian Boarding Pass */}
                <div className="flex flex-col justify-between rounded-[24px] bg-[#07090D] p-6 text-white shadow-[0_24px_48px_-14px_rgba(2,28,68,0.5)]">
                  <div className="flex items-start justify-between">
                    {renderFlag(activeTrip.flag)}
                    <div className="text-right">
                      <span
                        translate="no"
                        className="block text-sm font-medium text-[#A4ACB8] tabular-nums"
                      >
                        {activeTrip.flightCode}
                      </span>
                      <span
                        translate="no"
                        className="block text-xs text-[#646D7C] tabular-nums"
                      >
                        {activeTrip.bookingRef}
                      </span>
                    </div>
                  </div>

                  <div className="my-7">
                    <span className="block text-xs font-medium text-[#2A90FF]">
                      {activeTrip.country}
                    </span>
                    <span className="mt-1 block text-4xl font-medium tracking-[-0.04em] tabular-nums">
                      {activeTrip.daysLeft} Days
                    </span>
                    <span className="mt-1 block text-xs text-[#8A94A6]">
                      {activeTrip.departureDate} · {activeTrip.terminal} · Gate {activeTrip.gate}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#A4ACB8]">
                    <span className="inline-flex items-center gap-1.5 text-[#55CC7A]">
                      <span className="h-2 w-2 rounded-full bg-[#55CC7A]" />
                      {activeTrip.status}
                    </span>
                    <span className="tabular-nums">Seat {activeTrip.seat}</span>
                  </div>
                </div>

                {/* White Live Route + Document Drawer */}
                <div className="flex flex-col justify-between rounded-[24px] bg-white p-6 text-[#0B0D12] shadow-[0_24px_48px_-14px_rgba(2,44,102,0.28)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold tracking-[-0.02em]">
                        {activeTrip.origin}
                      </span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#475569]" />
                    </div>
                    <div className="my-3 flex items-center gap-3 text-xs font-medium text-[#42AE64] tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <FlightPlaneIcon className="h-3.5 w-3.5 rotate-[140deg] text-[#1D86F5]" />
                        {activeTrip.departureTime}
                      </span>
                      <span className="h-px flex-1 border-t border-dashed border-[#CBD5E1]" />
                      <span>{activeTrip.arrivalTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold tracking-[-0.02em]">
                        {activeTrip.destination}
                      </span>
                      <ArrowDownRight aria-hidden="true" className="h-4 w-4 text-[#475569]" />
                    </div>

                    <div className="mt-5 border-t border-[#E6EEF8] pt-4">
                      <div className="flex items-center justify-between text-xs text-[#526074]">
                        <span>Offline folder</span>
                        <span className="inline-flex items-center gap-1 font-medium text-[#0374DA]">
                          <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
                          Ready
                        </span>
                      </div>
                      <ul className="mt-2.5 space-y-1.5">
                        {activeTrip.documents.slice(0, 3).map((doc) => (
                          <li
                            key={doc}
                            className="flex items-center gap-2 text-xs font-medium text-[#1E293B]"
                          >
                            {doc.toLowerCase().includes("boarding") ? (
                              <Plane
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0 text-[#0374DA]"
                              />
                            ) : (
                              <FileText
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0 text-[#0374DA]"
                              />
                            )}
                            <span className="truncate">{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onCheckLive(activeTrip)}
                    className="mt-5 flex min-h-[42px] w-full cursor-pointer items-center justify-center rounded-xl bg-[#0B0D12] px-4 text-xs font-medium text-white transition-[background-color] duration-150 hover:bg-[#1E222B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0374DA]"
                  >
                    Check it live
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="mx-auto max-w-[1120px] scroll-mt-12 px-5 py-16 sm:px-8 sm:py-24"
      >
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-lg">
            <h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-[#0B0D12] sm:text-4xl">
              Simple pricing for every kind of traveler
            </h2>
            <p className="mt-3 text-base text-[#526074]">
              Start free with offline tickets and upgrade when you want live flight alerts.
            </p>
          </div>

          <div
            role="group"
            aria-label="Billing interval"
            className="inline-flex self-start rounded-full border border-[#D4E3F5] bg-white p-1"
          >
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              aria-pressed={billing === "monthly"}
              className={`min-h-[38px] cursor-pointer rounded-full px-4 text-sm font-medium transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0374DA] ${
                billing === "monthly"
                  ? "bg-[#0B0D12] text-white"
                  : "text-[#526074] hover:text-[#0B0D12]"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              aria-pressed={billing === "yearly"}
              className={`min-h-[38px] cursor-pointer rounded-full px-4 text-sm font-medium transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0374DA] ${
                billing === "yearly"
                  ? "bg-[#0B0D12] text-white"
                  : "text-[#526074] hover:text-[#0B0D12]"
              }`}
            >
              Yearly · Save 40%
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PRICING_PLANS.map((plan) => {
            const price = billing === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;
            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-[28px] p-8 ${
                  plan.highlighted
                    ? "bg-[#0B0D12] text-white shadow-[0_28px_60px_-20px_rgba(3,48,110,0.4)]"
                    : "border border-[#DCE8F6] bg-white text-[#0B0D12] shadow-[0_16px_40px_-24px_rgba(3,72,150,0.16)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-semibold tracking-[-0.02em]">
                      {plan.name}
                    </h3>
                    {plan.highlighted && (
                      <span className="rounded-full bg-[#1A8DF0]/20 px-3 py-1 text-xs font-medium text-[#69BDFC]">
                        Most popular
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-2 text-sm ${
                      plan.highlighted ? "text-[#9CA7B8]" : "text-[#526074]"
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  <div className="mt-7 flex items-baseline gap-1.5">
                    <span className="text-5xl font-semibold tracking-[-0.04em] tabular-nums">
                      ${price}
                    </span>
                    <span
                      className={`text-sm ${
                        plan.highlighted ? "text-[#8A94A6]" : "text-[#526074]"
                      }`}
                    >
                      {price === 0 ? "forever" : "/ month"}
                    </span>
                  </div>

                  <ul className="mt-7 space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          aria-hidden="true"
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.highlighted ? "text-[#3B9EFF]" : "text-[#0374DA]"
                          }`}
                        />
                        <span
                          className={plan.highlighted ? "text-[#E2E8F0]" : "text-[#334155]"}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={onDownload}
                  className={`mt-8 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-[background-color,transform] duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A8DF0] focus-visible:ring-offset-2 ${
                    plan.highlighted
                      ? "bg-white text-[#0B0D12] hover:bg-[#EFF6FF]"
                      : "bg-[#0B0D12] text-white hover:bg-[#1E222B]"
                  }`}
                >
                  {plan.id === "free" && <AppleMark className="h-4 w-4" />}
                  <span>{plan.ctaLabel}</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Help / FAQ Section */}
      <section
        id="help"
        className="mx-auto max-w-[1120px] scroll-mt-12 px-5 py-16 sm:px-8 sm:py-24"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-[#0B0D12] sm:text-4xl">
              Questions answered before takeoff
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#526074]">
              Need help importing an airline booking? Reach our travel support team at{" "}
              <a
                href="mailto:support@capsule.example"
                className="font-medium text-[#0374DA] underline decoration-[#0374DA]/30 underline-offset-4 hover:decoration-[#0374DA]"
              >
                support@capsule.example
              </a>
              .
            </p>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-[#DCE8F6] bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-[15.5px] font-medium text-[#0B0D12] transition-[background-color] duration-150 hover:bg-[#F8FBFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0374DA]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-[#526074] transition-[transform] duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#EDF3FB] px-5 py-4 text-sm leading-relaxed text-[#526074]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="company"
        className="border-t border-[#DCE8F6] bg-white text-[#526074]"
      >
        <div className="mx-auto flex max-w-[1120px] flex-col justify-between gap-8 px-5 py-12 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0374DA]">
              <CapsuleLogoMark className="h-5 w-5" />
            </div>
            <div>
              <span
                translate="no"
                className="block text-sm font-semibold tracking-[-0.02em] text-[#0B0D12]"
              >
                Capsule
              </span>
              <span className="block text-xs text-[#64748B]">
                Place for your tickets, booking and documents.
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <a href="#features" className="hover:text-[#0B0D12]">
              Features
            </a>
            <a href="#wallet" className="hover:text-[#0B0D12]">
              Trip Vault
            </a>
            <a href="#pricing" className="hover:text-[#0B0D12]">
              Pricing
            </a>
            <a href="#help" className="hover:text-[#0B0D12]">
              Help
            </a>
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#0B0D12] px-4 text-xs font-medium text-white hover:bg-[#1E222B]"
            >
              <AppleMark className="h-3.5 w-3.5" />
              <span>Download for IOS</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
