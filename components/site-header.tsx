"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { spo2ModulesCategory } from "@/data/spo2Modules";
import { clinicalThermometersCategory, clinicalThermometersHref } from "@/data/thermometerModels";

function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M5 7.5l5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const productLinks = [
  {
    label: "Pulse Oximeters",
    href: "/products/pulse-oximeter",
  },
  {
    label: "Blood Pressure Monitors",
    href: "/products/blood-pressure-monitor",
  },
  {
    label: clinicalThermometersCategory,
    href: clinicalThermometersHref,
  },
  {
    label: "Nebulizers",
    href: "/products/nebulizers",
  },
  {
    label: spo2ModulesCategory,
    href: "/products/monitoring-modules",
  },
];

const mainLinks = [
  { label: "OEM/ODM", href: "/oem-odm" },
  { label: "Manufacturing & Quality", href: "/manufacturing-quality" },
  { label: "Insights", href: "/resources" },
  { label: "About", href: "/about" },
];

type DesktopMenu = "products" | null;

function isPathActive(pathname: string, href: string) {
  const [path, hash] = href.split("#");

  if (hash) {
    return false;
  }

  if (
    path === "/products/pulse-oximeter" &&
    ["/products/fingertip-pulse-oximeter", "/products/handheld-pulse-oximeter", "/products/pediatric-pulse-oximeter", "/products/wearable-monitoring"].some(
      (category) => pathname === category || pathname.startsWith(`${category}/`),
    )
  ) {
    return true;
  }

  return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
}

function DesktopDropdown({
  label,
  links,
  open,
  active,
  align = "left",
  pathname,
  onToggle,
  onNavigate,
}: {
  label: string;
  links: typeof productLinks;
  open: boolean;
  active: boolean;
  align?: "left" | "right";
  pathname: string;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  return (
    <div
      className="relative"
      onBlur={(event) => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          onNavigate();
        }
      }}
    >
      <button
        type="button"
        aria-controls="product-links"
        aria-expanded={open}
        data-active={active || undefined}
        onClick={onToggle}
        className="nav-item gap-1"
      >
        {label}
        <ChevronIcon />
      </button>

      <div
        className={`${open ? "visible pointer-events-auto opacity-100" : "invisible pointer-events-none opacity-0"} absolute top-full z-50 w-[280px] pt-3 transition duration-150 ${align === "right" ? "right-0" : "left-0"}`}
      >
        <div id="product-links" className="grid rounded-lg border border-slate-200 bg-white p-2 whitespace-normal shadow-xl ring-1 ring-black/5">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isPathActive(pathname, item.href) ? "page" : undefined}
              onClick={onNavigate}
              className="nav-menu-item"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-slate-100 pt-3 first:border-0 first:pt-0">
      <p className="px-3 text-xs font-semibold text-slate-500">{title}</p>
      <div className="mt-2 grid gap-1">{children}</div>
    </div>
  );
}

function MobileLink({
  href,
  children,
  onNavigate,
  active = false,
}: {
  href: string;
  children: React.ReactNode;
  onNavigate?: () => void;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className="nav-menu-item"
    >
      {children}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);
  const [openMenu, setOpenMenu] = useState<DesktopMenu>(null);

  const closeMobileMenu = () => {
    if (mobileMenuRef.current) {
      mobileMenuRef.current.open = false;
    }
  };

  const closeAllMenus = () => {
    setOpenMenu(null);
    closeMobileMenu();
  };

  useEffect(() => {
    if (mobileMenuRef.current) {
      mobileMenuRef.current.open = false;
    }
  }, [pathname]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;

      if (target && headerRef.current && !headerRef.current.contains(target)) {
        setOpenMenu(null);

        if (mobileMenuRef.current) {
          mobileMenuRef.current.open = false;
        }
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        headerRef.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
        setOpenMenu(null);

        if (mobileMenuRef.current?.open) {
          mobileMenuRef.current.querySelector("summary")?.focus();
          mobileMenuRef.current.open = false;
        }
      }
    };

    const desktop = window.matchMedia("(min-width: 48rem)");
    const resetMenus = () => {
      setOpenMenu(null);
      closeMobileMenu();
    };
    desktop.addEventListener("change", resetMenus);
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      desktop.removeEventListener("change", resetMenus);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const productsActive = pathname === "/products" || pathname.startsWith("/products/");

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/94 backdrop-blur-xl"
    >
      <nav className="site-container flex items-center justify-between gap-2 py-2.5 lg:gap-4 lg:py-3.5" aria-label="Main navigation">
        <Link
          href="/"
          onClick={closeAllMenus}
          className="flex min-h-11 shrink-0 flex-col items-start justify-center gap-0.5"
          aria-label="YimiLife homepage"
        >
          <Image
            src="/homepage/P2/Yimilife-logo.png"
            alt="YimiLife"
            width={3041}
            height={649}
            sizes="148px"
            className="h-auto w-[112px] min-[360px]:w-[148px] md:max-lg:w-[120px]"
            preload
          />
          <p className="hidden text-xs font-medium text-slate-600 min-[360px]:block md:max-lg:hidden">Medical Device OEM/ODM</p>
        </Link>

        <div className="site-nav-links hidden items-center gap-1 whitespace-nowrap md:flex md:max-lg:gap-0">
          <DesktopDropdown
            label="Products"
            links={productLinks}
            open={openMenu === "products"}
            active={productsActive}
            pathname={pathname}
            onToggle={() =>
              setOpenMenu((current) => (current === "products" ? null : "products"))
            }
            onNavigate={closeAllMenus}
          />

          {mainLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={isPathActive(pathname, href) ? "page" : undefined}
              onClick={closeAllMenus}
              className="nav-item"
            >
              {label}
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          aria-current={pathname === "/contact" ? "page" : undefined}
          onClick={closeAllMenus}
          className="button-primary ml-auto md:ml-0"
        >
          Contact
          <ArrowIcon className="ml-2 hidden h-4 w-4 lg:block" />
        </Link>

        <details
          ref={mobileMenuRef}
          className="relative md:hidden"
          onBlur={(event) => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
              closeMobileMenu();
            }
          }}
        >
          <summary className="site-control flex cursor-pointer list-none items-center border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-800">
            Menu
          </summary>
          <div className="absolute right-0 top-12 z-50 grid max-h-[calc(100dvh-5rem)] w-[calc(100vw-3rem)] max-w-[340px] gap-2 overflow-y-auto overscroll-contain rounded-lg border border-slate-200 bg-white p-4 shadow-xl">
            {[{ title: "Products", links: productLinks }, { title: "Main pages", links: mainLinks }].map(({ title, links }) => (
              <MobileSection key={title} title={title}>
                {links.map(({ label, href }) => (
                  <MobileLink key={href} href={href} active={isPathActive(pathname, href)} onNavigate={closeAllMenus}>
                    {label}
                  </MobileLink>
                ))}
              </MobileSection>
            ))}
          </div>
        </details>
      </nav>
    </header>
  );
}
