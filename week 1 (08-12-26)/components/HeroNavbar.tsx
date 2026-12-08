"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { CapsuleLogoMark } from "@/components/BrandIcons";
import {
  COMPANY_DROPDOWN_ITEMS,
  HELP_DROPDOWN_ITEMS,
  type NavDropdownItem,
} from "@/lib/capsule-data";

interface HeroNavbarProps {
  onOpenLogin: () => void;
}

type DropdownKey = "company" | "help" | null;

export function HeroNavbar({ onOpenLogin }: HeroNavbarProps) {
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    function handlePointerDown(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, []);

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  const renderDropdownPanel = (items: NavDropdownItem[]) => (
    <div
      role="menu"
      className="absolute left-1/2 top-[calc(100%+12px)] z-50 w-72 -translate-x-1/2 rounded-2xl border border-white/30 bg-[#0A6CC8]/90 p-2 text-left text-white shadow-[0_24px_48px_-12px_rgba(2,42,96,0.45)] backdrop-blur-xl"
    >
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          role="menuitem"
          onClick={() => setOpenMenu(null)}
          className="block rounded-xl px-3.5 py-2.5 transition-[background-color] duration-150 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <span className="block text-[13.5px] font-medium text-white">
            {item.label}
          </span>
          <span className="mt-0.5 block text-[12px] leading-snug text-white/75">
            {item.description}
          </span>
        </a>
      ))}
    </div>
  );

  return (
    <header className="relative z-40 flex w-full justify-center px-4 pt-5 sm:pt-6">
      <nav
        ref={navRef}
        aria-label="Primary"
        className="capsule-glass-nav relative flex w-full max-w-[492px] items-center justify-between rounded-full border border-white/25 py-1.5 pl-3.5 pr-1.5 sm:py-[7px] sm:pl-4 sm:pr-2"
      >
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2 rounded-full py-1 pr-2 text-white transition-[opacity] duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90"
        >
          <CapsuleLogoMark className="h-[22px] w-[22px] shrink-0" />
          <span
            translate="no"
            className="text-[15px] font-semibold tracking-[-0.02em] text-white"
          >
            Capsule
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-5 sm:flex">
          <a
            href="#pricing"
            className="rounded-full px-1.5 py-1.5 text-[13.5px] font-normal text-white/90 transition-[color] duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90"
          >
            Pricing
          </a>

          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === "company"}
              aria-haspopup="menu"
              onClick={() => toggleDropdown("company")}
              className="flex cursor-pointer items-center gap-1 rounded-full px-1.5 py-1.5 text-[13.5px] font-normal text-white/90 transition-[color] duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90"
            >
              <span>Company</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-3.5 w-3.5 text-white/80 transition-[transform] duration-200 ${
                  openMenu === "company" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openMenu === "company" && renderDropdownPanel(COMPANY_DROPDOWN_ITEMS)}
          </div>

          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === "help"}
              aria-haspopup="menu"
              onClick={() => toggleDropdown("help")}
              className="flex cursor-pointer items-center gap-1 rounded-full px-1.5 py-1.5 text-[13.5px] font-normal text-white/90 transition-[color] duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90"
            >
              <span>Help</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-3.5 w-3.5 text-white/80 transition-[transform] duration-200 ${
                  openMenu === "help" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openMenu === "help" && renderDropdownPanel(HELP_DROPDOWN_ITEMS)}
          </div>
        </div>

        {/* Right Action + Mobile Toggle */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenLogin}
            className="capsule-glass-pill-btn cursor-pointer touch-manipulation rounded-full border border-white/20 px-4 py-1.5 text-[13.5px] font-medium text-white transition-[background-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Log in
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-white transition-[background-color] duration-150 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:hidden"
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Menu aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="absolute inset-x-0 top-[calc(100%+10px)] z-50 rounded-3xl border border-white/25 bg-[#0669C8]/95 p-3 text-white shadow-[0_24px_48px_-12px_rgba(2,42,96,0.5)] backdrop-blur-xl sm:hidden">
            <div className="flex flex-col gap-1">
              <a
                href="#pricing"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-2xl px-4 text-sm font-medium text-white/95 hover:bg-white/15"
              >
                Pricing
              </a>
              <a
                href="#features"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-2xl px-4 text-sm font-medium text-white/95 hover:bg-white/15"
              >
                Company
              </a>
              <a
                href="#wallet"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-2xl px-4 text-sm font-medium text-white/95 hover:bg-white/15"
              >
                Trip Vault
              </a>
              <a
                href="#help"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-2xl px-4 text-sm font-medium text-white/95 hover:bg-white/15"
              >
                Help
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
