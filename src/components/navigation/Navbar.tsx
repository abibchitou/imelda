"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { mainNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500",
          scrolled
            ? "border-ink/10 bg-paper/90 backdrop-blur-sm"
            : "border-transparent bg-transparent"
        )}
      >
        <div className="page-frame flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 text-sm font-extrabold tracking-[-0.01em] text-ink sm:text-base"
            aria-label={siteConfig.name}
          >
            <span className="text-2xl leading-none" aria-hidden="true">
              I<span className="text-accent">B</span>
            </span>
            {siteConfig.name}
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-9 md:flex">
            {mainNavigation
              .filter((item) => item.href !== "/" && item.href !== "/contact")
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "border-b-2 py-1 text-[0.8125rem] font-semibold transition-colors",
                    isActive(item.href)
                      ? "border-accent text-ink"
                      : "border-transparent text-ink/65 hover:text-ink"
                  )}
                >
                  {item.label}
                </Link>
              ))}
          </nav>

          <Link href="/contact" className="btn btn-ghost hidden !min-h-10 !px-5 !py-2 md:inline-flex">
            Me contacter <span aria-hidden="true">→</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={mobileOpen}
            className="meta meta-strong inline-flex h-11 items-center md:hidden"
          >
            Menu
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col bg-paper md:hidden"
          >
            <div className="page-frame flex h-16 w-full items-center justify-between">
              <span className="text-sm font-extrabold text-ink">{siteConfig.name}</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Fermer le menu"
                className="meta meta-strong inline-flex h-11 items-center"
              >
                Fermer
              </button>
            </div>

            <nav
              aria-label="Menu mobile"
              className="page-frame flex w-full flex-1 flex-col justify-center"
            >
              <ul className="border-t border-ink/20">
                {mainNavigation.map((item, idx) => (
                  <li key={item.href} className="border-b border-ink/20">
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "flex min-h-[4.25rem] items-baseline gap-5 py-3 text-4xl font-extrabold tracking-[-0.03em] transition-colors",
                        isActive(item.href) ? "text-accent" : "text-ink"
                      )}
                    >
                      <span className="meta w-6">{String(idx + 1).padStart(2, "0")}</span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <p className="meta page-frame w-full pb-8">
              {siteConfig.role} — {siteConfig.location}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
