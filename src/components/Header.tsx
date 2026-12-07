import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface HeaderProps {
  onBookClick: () => void;
  onNavigate?: (selector: string) => void;
}

const NAV_ITEMS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'OUR TREATMENTS', href: '#treatments' },
  { label: 'REVIEWS', href: '#reviews' },
  { label: 'LOCATION', href: '#location' },
];

export function Header({ onBookClick, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [glint, setGlint] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  const navRef = useRef<HTMLElement | null>(null);
  const manualScrollLockRef = useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.querySelector(item.href)).filter(
      (el): el is Element => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < manualScrollLockRef.current) return;
        let topVisible: { id: string; ratio: number } | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!topVisible || entry.intersectionRatio > topVisible.ratio) {
              topVisible = { id: `#${entry.target.id}`, ratio: entry.intersectionRatio };
            }
          }
        }
        if (topVisible) {
          setActiveHref(topVisible.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setActiveHref(href);
    manualScrollLockRef.current = Date.now() + 900;
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !navRef.current) return;
    const rect = navRef.current.getBoundingClientRect();
    setGlint({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  const lensTransition = prefersReducedMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.78 };

  return (
    <header
      className={`sticky top-0 z-40 px-4 sm:px-6 lg:px-9 py-3.5 transition-colors duration-200 rounded-t-[28px] ${
        isScrolled
          ? 'bg-white/75 backdrop-blur-xl shadow-[0_8px_28px_rgba(0,130,195,0.08)] border-b border-white/80'
          : 'bg-white'
      }`}
    >
      <div className="flex items-center justify-between gap-2 lg:gap-4 xl:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00B4F1] rounded-md"
        >
          <span className="text-sm sm:text-base lg:text-lg font-extrabold tracking-tight text-[#00B4F1]">
            TOOTH<span className="text-[#14181F] font-semibold">SCAPE</span>
          </span>
        </a>

        {/* Zone 2: Apple iOS 26 Liquid Glass navigation bar (all 5 items fit cleanly from 768px up) */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          onMouseMove={handleNavMouseMove}
          onMouseLeave={() => {
            setHoveredHref(null);
            setGlint((prev) => ({ ...prev, visible: false }));
          }}
          className="hidden md:flex items-center flex-nowrap relative p-1 rounded-full ios-liquid-glass-nav shrink-0"
        >
          {/* Clipped specular layer so outer edges stay crisp without clipping nav labels */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full overflow-hidden"
          >
            <span className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
            {!prefersReducedMotion && glint.visible && (
              <span
                className="absolute inset-0 transition-opacity duration-150"
                style={{
                  background: `radial-gradient(110px circle at ${glint.x}px ${glint.y}px, rgba(255, 255, 255, 0.75), rgba(186, 231, 250, 0.16) 45%, transparent 72%)`,
                }}
              />
            )}
          </span>

          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            const isHovered = hoveredHref === item.href && !isActive;

            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative z-10 px-2.5 lg:px-3.5 xl:px-4 py-1.5 lg:py-2 rounded-full text-[10px] lg:text-[11px] font-bold tracking-[0.04em] lg:tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B4F1] ${
                  isActive
                    ? 'text-[#D93D12]'
                    : 'text-[#1E293B] hover:text-[#0F172A]'
                }`}
              >
                {isHovered && (
                  <motion.span
                    layoutId="ios26-liquid-glass-hover"
                    transition={lensTransition}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full ios-liquid-glass-hover -z-10"
                  />
                )}
                {isActive && (
                  <motion.span
                    layoutId="ios26-liquid-glass-pill"
                    transition={lensTransition}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full ios-liquid-glass-lens -z-10"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Orange Apple iOS 26 Liquid Glass Book Appointment CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex relative overflow-hidden items-center gap-1.5 lg:gap-2 rounded-full ios-liquid-glass-orange text-white px-3.5 lg:px-5 py-2 lg:py-2.5 text-[10px] lg:text-[11px] font-bold uppercase tracking-wider transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14181F]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/85 to-transparent"
            />
            <span>BOOK APPOINTMENT</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full ios-liquid-glass-nav text-[#14181F] transition-transform duration-150 active:scale-95 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Liquid Glass Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-3 p-2.5 rounded-2xl ios-liquid-glass-nav flex flex-col gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold tracking-wider transition-colors whitespace-nowrap ${
                  isActive
                    ? 'ios-liquid-glass-lens text-[#D93D12]'
                    : 'text-[#1E293B] hover:bg-white/55 hover:text-[#0095CC]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="mt-1.5 relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-full ios-liquid-glass-orange text-white px-5 py-3 text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/85 to-transparent"
            />
            <span>BOOK APPOINTMENT</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  );
}
