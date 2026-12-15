"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "./Icons";
import { EASE } from "./Reveal";

const links = [
  { label: "Services", href: "#services" },
  { label: "Live sites", href: "/work" },
  { label: "Industries", href: "#industries" },
  { label: "Team", href: "#team" },
  { label: "Stack", href: "#stack" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const home = pathname === "/";
  // On other pages, section anchors point back to the home page.
  const resolve = (href) => (href.startsWith("#") && !home ? `/${href}` : href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll to a section explicitly so mobile-menu clicking works even
  // though the menu (and its <a>) is unmounted by React on close.
  const handleNav = (e, href) => {
    setOpen(false);
    if (!href.startsWith("#") || !home) return; // let the browser / router navigate
    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;
    setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
      className="navbar"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease",
        background: scrolled ? "rgb(var(--bg-rgb) / 0.75)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgb(var(--ink) / 0.08)" : "1px solid transparent",
      }}
    >
      <div className="container nav-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">
            <Icon name="spark" size={18} />
          </span>
          Webscape<span className="gradient-text">.</span>
        </Link>

        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={resolve(l.href)} className={pathname === l.href || (l.href === "/work" && pathname.startsWith("/work")) ? "active" : ""}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="nav-cta">
          <Link href="/contact#enquiry" className="btn btn-primary nav-btn">
            Start a project
            <Icon name="arrow" size={16} />
          </Link>
          <button
            className="nav-toggle"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="container">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={resolve(l.href)}
                  onClick={(e) => handleNav(e, l.href)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.35 }}
                >
                  {l.label}
                </motion.a>
              ))}
              <Link href="/contact#enquiry" className="btn btn-primary mobile-cta" onClick={() => setOpen(false)}>
                Start a project <Icon name="arrow" size={16} />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}