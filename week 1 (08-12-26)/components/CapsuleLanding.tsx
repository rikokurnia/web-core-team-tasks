"use client";

import { useState } from "react";
import Image from "next/image";
import { AppleMark } from "@/components/BrandIcons";
import { HeroCardsCluster } from "@/components/HeroCardsCluster";
import { HeroNavbar } from "@/components/HeroNavbar";
import {
  InteractiveModals,
  type ActiveModal,
} from "@/components/InteractiveModals";
import { LandingSections } from "@/components/LandingSections";
import { TRIPS_DATA, type TripCountdownItem } from "@/lib/capsule-data";

export function CapsuleLanding() {
  const [trips, setTrips] = useState<TripCountdownItem[]>(TRIPS_DATA);
  const [modal, setModal] = useState<ActiveModal>(null);

  const usaTrip = trips.find((t) => t.id === "usa") ?? trips[0];
  const norwayTrip = trips.find((t) => t.id === "norway") ?? trips[1] ?? trips[0];

  const handleTripCreated = (newTrip: TripCountdownItem) => {
    setTrips((prev) => [newTrip, ...prev]);
  };

  return (
    <>
      <main id="main-content" className="w-full overflow-x-clip">
        {/* Full-screen Sky & Cumulus Hero matching example.jpeg */}
        <section
          id="top"
          className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0374DA]"
        >
          {/* Photorealistic blue sky and cumulus clouds backdrop */}
          <Image
            src="/images/hero-sky-clouds.webp"
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className="pointer-events-none select-none object-cover object-center"
          />

          {/* Subtle top-edge clarity veil for glass pill contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0266C4]/35 to-transparent"
          />

          {/* Centered Floating Glass Navbar */}
          <HeroNavbar onOpenLogin={() => setModal({ type: "login" })} />

          {/* Centered Hero Composition */}
          <div className="relative z-10 my-auto flex w-full flex-col items-center px-3 pb-10 pt-7 sm:pb-12 sm:pt-5 lg:pb-14 lg:pt-6">
            {/* Iconic 3-Line Display Headline with Bottom Fade */}
            <h1 className="animate-hero-enter hero-headline-gradient text-center text-[clamp(2.85rem,6.4vw,5.45rem)] font-medium leading-[0.97] tracking-[-0.045em] select-none">
              <span className="block">Place for your</span>
              <span className="block">tickets, booking</span>
              <span className="block">and documents</span>
            </h1>

            {/* Floating 4-Card Travel Collage overlapping "and documents" */}
            <div className="animate-hero-enter-delay-1 mt-4 w-full sm:-mt-6 md:-mt-8 lg:-mt-[34px]">
              <HeroCardsCluster
                usaTrip={usaTrip}
                norwayTrip={norwayTrip}
                onAddStuff={() => setModal({ type: "add" })}
                onCheckLive={() => setModal({ type: "live", trip: usaTrip })}
                onInspectTrip={(trip) => setModal({ type: "trip", trip })}
              />
            </div>

            {/* 3-Line Subtitle + Pure White Download Pill */}
            <div className="animate-hero-enter-delay-2 mt-7 flex flex-col items-center px-4 text-center sm:mt-8 lg:mt-10">
              <p className="max-w-[330px] text-[15.5px] font-normal leading-[1.42] tracking-[-0.015em] text-white/95 drop-shadow-[0_1px_14px_rgba(3,78,166,0.34)] sm:text-[17px] lg:text-[18.5px]">
                <span className="block">Everything related to travelling</span>
                <span className="block">stored in one place. Never</span>
                <span className="block">forget anything important.</span>
              </p>

              <button
                type="button"
                onClick={() => setModal({ type: "download" })}
                className="mt-5 inline-flex min-h-[48px] cursor-pointer touch-manipulation items-center justify-center gap-2.5 rounded-full bg-white px-7 text-[15px] font-medium tracking-[-0.015em] text-[#0B0D12] shadow-[0_14px_34px_-6px_rgba(3,56,128,0.28)] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#FAFDFE] hover:shadow-[0_20px_42px_-8px_rgba(3,56,128,0.36)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A8DF0] sm:mt-6 sm:min-h-[52px] sm:px-8 sm:text-[16px]"
              >
                <AppleMark className="h-[18px] w-[15px] -translate-y-[1px] shrink-0" />
                <span>Download for IOS</span>
              </button>
            </div>
          </div>
        </section>

        {/* Below-the-fold responsive sections */}
        <LandingSections
          trips={trips}
          onDownload={() => setModal({ type: "download" })}
          onAddTrip={() => setModal({ type: "add" })}
          onCheckLive={(trip) => setModal({ type: "live", trip })}
        />
      </main>

      <InteractiveModals
        modal={modal}
        onClose={() => setModal(null)}
        onTripCreated={handleTripCreated}
      />
    </>
  );
}
