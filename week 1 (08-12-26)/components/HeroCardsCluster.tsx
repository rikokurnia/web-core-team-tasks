"use client";

import { ArrowDownRight, ArrowUpRight, PlusCircle } from "lucide-react";
import {
  BookingTicketIcon,
  DocumentPhoneIcon,
  FlightPlaneIcon,
  NorwayFlagIcon,
  UsaFlagIcon,
} from "@/components/BrandIcons";
import type { TripCountdownItem } from "@/lib/capsule-data";

interface HeroCardsClusterProps {
  usaTrip: TripCountdownItem;
  norwayTrip: TripCountdownItem;
  onAddStuff: () => void;
  onCheckLive: () => void;
  onInspectTrip: (trip: TripCountdownItem) => void;
}

export function HeroCardsCluster({
  usaTrip,
  norwayTrip,
  onAddStuff,
  onCheckLive,
  onInspectTrip,
}: HeroCardsClusterProps) {
  return (
    <div
      aria-label="Capsule travel cards preview"
      className="relative z-20 mx-auto w-full max-w-[920px] px-4 sm:px-6"
    >
      {/* Desktop / Tablet faithful overlapping collage */}
      <div className="hidden items-center justify-center sm:flex md:gap-5 lg:gap-7">
        {/* Card 1: Manage your flights... (Left white card, tilted counter-clockwise) */}
        <div className="hero-card-shadow-light relative z-10 w-[238px] shrink-0 -rotate-[5.5deg] rounded-[22px] bg-white px-5 pb-4 pt-5 text-left transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:-rotate-[4deg] md:w-[258px] lg:w-[272px]">
          <p className="text-[14.5px] font-medium leading-[1.36] tracking-[-0.02em] text-[#111318] md:text-[15.5px]">
            <span className="block">
              Manage your flights,
              <FlightPlaneIcon className="ml-1 inline-block h-[15px] w-[15px] -translate-y-[1px] rotate-[40deg] text-[#1D86F5]" />
            </span>
            <span className="block">
              bookings and documents
              <BookingTicketIcon className="ml-1 inline-block h-[14px] w-[14px] -translate-y-[1px]" />
            </span>
            <span className="block">
              directly in one app
              <DocumentPhoneIcon className="ml-1 inline-block h-[14px] w-[14px] -translate-y-[1px]" />
            </span>
          </p>

          <button
            type="button"
            onClick={onAddStuff}
            className="mt-5 flex w-full cursor-pointer touch-manipulation items-center justify-center gap-1.5 rounded-[10px] bg-[#141518] px-4 py-2.5 text-[12.5px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#23262E] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A8DF0] focus-visible:ring-offset-2 md:text-[13px]"
          >
            <PlusCircle aria-hidden="true" className="h-3.5 w-3.5 text-white/85" />
            <span>Add your stuff</span>
          </button>
        </div>

        {/* Center Pair: Norway (behind, clockwise) + USA (front obsidian, counter-clockwise) */}
        <div className="relative flex shrink-0 items-center">
          {/* Card 2: Norway Countdown Card */}
          <button
            type="button"
            onClick={() => onInspectTrip(norwayTrip)}
            aria-label={`Inspect ${norwayTrip.country} trip, ${norwayTrip.daysLeft} days left, ${norwayTrip.departureDate}`}
            className="hero-card-shadow-light relative z-10 -mr-[68px] flex h-[156px] w-[148px] shrink-0 cursor-pointer touch-manipulation rotate-[10deg] flex-col justify-between rounded-[22px] bg-white p-4 text-left transition-[transform,box-shadow] duration-300 ease-out hover:z-30 hover:-translate-y-2 hover:rotate-[6deg] focus-visible:z-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:-mr-[74px] md:h-[168px] md:w-[158px] lg:-mr-[78px] lg:h-[178px] lg:w-[168px]"
          >
            <NorwayFlagIcon className="h-[25px] w-[36px] rounded-[4px] shadow-[0_1px_2px_rgba(0,0,0,0.12)]" />
            <div>
              <span className="block text-[12px] font-medium text-[#2285F4]">
                {norwayTrip.country}
              </span>
              <span className="mt-0.5 block text-[22px] font-semibold leading-none tracking-[-0.03em] text-[#111318] tabular-nums lg:text-[24px]">
                {norwayTrip.daysLeft} Days
              </span>
              <span className="mt-1.5 block text-[11.5px] text-[#8A94A6]">
                {norwayTrip.departureDate}
              </span>
            </div>
          </button>

          {/* Card 3: USA Focal Black Card */}
          <button
            type="button"
            onClick={() => onInspectTrip(usaTrip)}
            aria-label={`Inspect ${usaTrip.country} flight ${usaTrip.flightCode}, ${usaTrip.daysLeft} days left, ${usaTrip.departureDate}`}
            className="hero-card-shadow-dark relative z-20 flex h-[186px] w-[186px] shrink-0 cursor-pointer touch-manipulation -rotate-[7deg] flex-col justify-between rounded-[24px] bg-gradient-to-b from-[#111318] via-[#07080C] to-[#040507] p-4 text-left transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-2 hover:-rotate-[5deg] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:h-[204px] md:w-[204px] md:p-5 lg:h-[216px] lg:w-[216px]"
          >
            {/* Top row: USA flag + Flight code */}
            <div className="flex items-start justify-between gap-2">
              <UsaFlagIcon className="h-[28px] w-[40px] rounded-[4px] shadow-[0_2px_6px_rgba(0,0,0,0.45)]" />
              <div className="text-right leading-tight">
                <span
                  translate="no"
                  className="block text-[13.5px] font-medium tracking-[-0.01em] text-[#A0A7B4] tabular-nums lg:text-[14.5px]"
                >
                  {usaTrip.flightCode}
                </span>
                <span
                  translate="no"
                  className="mt-0.5 block text-[10px] text-[#5D6472] tabular-nums lg:text-[10.5px]"
                >
                  {usaTrip.bookingRef}
                </span>
              </div>
            </div>

            {/* Bottom row: USA / 25 Days / Date + Dual Plane Vertical Route */}
            <div className="flex items-end justify-between gap-2">
              <div>
                <span className="block text-[12.5px] font-medium text-[#2289FF]">
                  {usaTrip.country}
                </span>
                <span className="mt-0.5 block text-[25px] font-medium leading-[1.06] tracking-[-0.035em] text-white tabular-nums md:text-[27px] lg:text-[29px]">
                  {usaTrip.daysLeft} Days
                </span>
                <span className="mt-1 block text-[11.5px] text-[#7A8291]">
                  {usaTrip.departureDate}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="flex flex-col items-center gap-1 pb-0.5 pr-0.5"
              >
                <FlightPlaneIcon className="h-[18px] w-[18px] text-[#2289FF]" />
                <span className="h-6 border-l border-dashed border-[#344056]" />
                <FlightPlaneIcon className="h-[18px] w-[18px] text-[#CBE6FF]" />
              </div>
            </div>
          </button>
        </div>

        {/* Card 4: New Jersey -> California Flight Card (Right white card, clockwise) */}
        <div className="hero-card-shadow-light relative z-10 w-[166px] shrink-0 rotate-[11.5deg] rounded-[22px] bg-white p-4 text-left transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:rotate-[9deg] md:w-[176px] lg:w-[184px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[15px] font-medium tracking-[-0.02em] text-[#111318] lg:text-[15.5px]">
              {usaTrip.origin}
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[#4B5563]"
              strokeWidth={1.75}
            />
          </div>

          <div className="my-3.5 flex flex-col gap-0.5 pl-0.5">
            <div className="flex items-center gap-2">
              <FlightPlaneIcon className="h-[15px] w-[15px] rotate-[145deg] text-[#1E84F5]" />
              <span className="text-[11.5px] font-medium text-[#52B770] tabular-nums">
                {usaTrip.departureTime}
              </span>
            </div>
            <span
              aria-hidden="true"
              className="ml-[7px] h-4 border-l border-dashed border-[#CBD5E1]"
            />
            <div className="flex items-center gap-2">
              <FlightPlaneIcon className="h-[15px] w-[15px] rotate-[145deg] text-[#6DB4F8]" />
              <span className="text-[11.5px] font-medium text-[#6CC687] tabular-nums">
                {usaTrip.arrivalTime}
              </span>
            </div>
          </div>

          <div className="mb-3.5 flex items-center justify-between gap-2">
            <span className="text-[15px] font-medium tracking-[-0.02em] text-[#111318] lg:text-[15.5px]">
              {usaTrip.destination}
            </span>
            <ArrowDownRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[#4B5563]"
              strokeWidth={1.75}
            />
          </div>

          <button
            type="button"
            onClick={onCheckLive}
            className="flex w-full cursor-pointer touch-manipulation items-center justify-center rounded-[10px] bg-[#141518] px-3 py-2 text-[12.5px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#23262E] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A8DF0] focus-visible:ring-offset-2"
          >
            Check it live
          </button>
        </div>
      </div>

      {/* Mobile responsive stack (zero overflow at 320px-639px) */}
      <div className="mx-auto grid max-w-[360px] grid-cols-2 gap-3 sm:hidden">
        {/* Card 1 full width */}
        <div className="hero-card-shadow-light col-span-2 rounded-[20px] bg-white p-4 text-left">
          <p className="text-[15px] font-medium leading-[1.35] tracking-[-0.02em] text-[#111318]">
            Manage your flights,
            <FlightPlaneIcon className="mx-1 inline-block h-4 w-4 rotate-[40deg] text-[#1D86F5]" />
            bookings and documents
            <BookingTicketIcon className="mx-1 inline-block h-3.5 w-3.5" />
            directly in one app
            <DocumentPhoneIcon className="ml-1 inline-block h-3.5 w-3.5" />
          </p>
          <button
            type="button"
            onClick={onAddStuff}
            className="mt-3.5 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-[#141518] px-4 text-[13px] font-medium text-white"
          >
            <PlusCircle aria-hidden="true" className="h-3.5 w-3.5 text-white/85" />
            <span>Add your stuff</span>
          </button>
        </div>

        {/* Card 3 USA Dark Card */}
        <button
          type="button"
          onClick={() => onInspectTrip(usaTrip)}
          className="hero-card-shadow-dark flex min-h-[176px] cursor-pointer flex-col justify-between rounded-[20px] bg-gradient-to-b from-[#111318] via-[#07080C] to-[#040507] p-3.5 text-left"
        >
          <div className="flex items-start justify-between gap-1">
            <UsaFlagIcon className="h-[22px] w-[32px] rounded-[3px]" />
            <div className="text-right leading-tight">
              <span translate="no" className="block text-[11.5px] font-medium text-[#A0A7B4] tabular-nums">
                {usaTrip.flightCode}
              </span>
              <span translate="no" className="block text-[9px] text-[#5D6472] tabular-nums">
                {usaTrip.bookingRef}
              </span>
            </div>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <span className="block text-[11px] font-medium text-[#2289FF]">
                {usaTrip.country}
              </span>
              <span className="block text-[21px] font-medium leading-tight tracking-[-0.03em] text-white tabular-nums">
                {usaTrip.daysLeft} Days
              </span>
              <span className="mt-0.5 block text-[10.5px] text-[#7A8291]">
                {usaTrip.departureDate}
              </span>
            </div>
            <div aria-hidden="true" className="flex flex-col items-center gap-0.5">
              <FlightPlaneIcon className="h-3.5 w-3.5 text-[#2289FF]" />
              <span className="h-4 border-l border-dashed border-[#344056]" />
              <FlightPlaneIcon className="h-3.5 w-3.5 text-[#CBE6FF]" />
            </div>
          </div>
        </button>

        {/* Card 4 Live Flight Card */}
        <div className="hero-card-shadow-light flex min-h-[176px] flex-col justify-between rounded-[20px] bg-white p-3.5 text-left">
          <div className="flex items-center justify-between gap-1">
            <span className="truncate text-[13.5px] font-medium text-[#111318]">
              {usaTrip.origin}
            </span>
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#4B5563]" />
          </div>
          <div className="my-1.5 flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5">
              <FlightPlaneIcon className="h-3.5 w-3.5 rotate-[145deg] text-[#1E84F5]" />
              <span className="text-[11px] font-medium text-[#52B770] tabular-nums">
                {usaTrip.departureTime}
              </span>
            </div>
            <span aria-hidden="true" className="ml-[6px] h-2.5 border-l border-dashed border-[#CBD5E1]" />
            <div className="flex items-center gap-1.5">
              <FlightPlaneIcon className="h-3.5 w-3.5 rotate-[145deg] text-[#6DB4F8]" />
              <span className="text-[11px] font-medium text-[#6CC687] tabular-nums">
                {usaTrip.arrivalTime}
              </span>
            </div>
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between gap-1">
              <span className="truncate text-[13.5px] font-medium text-[#111318]">
                {usaTrip.destination}
              </span>
              <ArrowDownRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#4B5563]" />
            </div>
            <button
              type="button"
              onClick={onCheckLive}
              className="flex min-h-[38px] w-full cursor-pointer items-center justify-center rounded-[9px] bg-[#141518] px-2 text-[11.5px] font-medium text-white"
            >
              Check it live
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
