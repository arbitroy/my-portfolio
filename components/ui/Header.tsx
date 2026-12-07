'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import { useActiveSection } from '@/hooks/useActiveSection';
import KayakGame from '@/components/ui/KayakGame';

const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Work', id: 'work' },
  { label: 'Skills', id: 'skills' },
  { label: 'Blog', id: 'blog' },
  { label: 'Contact', id: 'contact' }
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 64;
  window.scrollTo({ top, behavior: 'smooth' });
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';
  const activeSection = useActiveSection(SECTION_IDS);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [gameOpen, setGameOpen] = useState(false);
  const brandFocused = useRef(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Enter' && e.shiftKey && brandFocused.current) {
        e.preventDefault();
        // phones excluded — require at least tablet width
        if (window.innerWidth >= 768) setGameOpen(true);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function handleNavClick(id: string) {
    if (isHome) {
      scrollToSection(id);
    } else {
      router.push(`/#${id}`);
    }
    setMobileOpen(false);
  }

  return (
    <header className="fixed top-[18px] left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-[860px]">
      <nav
        className="flex items-center gap-3 px-2 py-2 rounded-[44px]"
        style={{
          background: 'rgba(4,18,42,0.82)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(193,232,255,0.18)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)'
        }}
      >
        {/* Brand */}
        <motion.button
          onClick={() => handleNavClick('home')}
          onFocus={() => { brandFocused.current = true; }}
          onBlur={() => { brandFocused.current = false; }}
          onMouseEnter={() => { brandFocused.current = true; }}
          onMouseLeave={() => { brandFocused.current = false; }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.93 }}
          transition={{ type: 'spring', stiffness: 450, damping: 22 }}
          className="flex items-center gap-2 shrink-0 pl-2"
          aria-label="Scroll to top"
          title="Shift+Enter for a surprise"
        >
          <motion.div
            whileHover={{ rotate: [-3, 3, 0] }}
            transition={{ duration: 0.35 }}
            className="w-[34px] h-[34px] rounded-[11px] flex items-center justify-center text-white text-[13px] font-clash font-bold shrink-0"
            style={{
              background: 'linear-gradient(135deg,#7DA0CA,#0a3a73)',
              boxShadow: '0 3px 0 #020e22'
            }}
          >
            AN
          </motion.div>
          <span className="text-white text-[15px] font-clash font-bold hidden sm:block">
            Austine
          </span>
        </motion.button>

        {/* Desktop nav pills */}
        <div className="hidden md:flex items-center gap-1 flex-1 justify-center">
          {NAV_ITEMS.map(({ label, id }) => {
            const isBlogRoute = id === 'blog' && pathname?.startsWith('/blog');
            const isActive = (isHome && activeSection === id) || isBlogRoute;
            return (
              <motion.button
                key={id}
                onClick={() => handleNavClick(id)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.93, y: 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                className="relative px-4 py-[9px] rounded-[30px] text-[14px] font-sans font-semibold whitespace-nowrap transition-colors"
                style={{
                  color: isActive ? '#ffffff' : '#C1E8FF'
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="headerActivePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="absolute inset-0 rounded-[30px]"
                    style={{
                      background: '#5483B3',
                      boxShadow: '0 3px 0 #0a3a73, 0 6px 16px rgba(84,131,179,0.4)'
                    }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {/* Résumé button */}
          <motion.a
            href="/resume.pdf"
            download
            className="hidden sm:flex px-4 py-[9px] rounded-[30px] text-[13px] font-sans font-bold shrink-0 items-center"
            style={{
              background: '#C1E8FF',
              color: '#021024',
              boxShadow: '0 4px 0 #7DA0CA, 0 12px 28px rgba(0,0,0,0.35)'
            }}
            whileHover={{ y: -2, scale: 1.05 }}
            whileTap={{
              y: 3,
              scale: 0.96,
              boxShadow: '0 1px 0 #7DA0CA, 0 4px 10px rgba(0,0,0,0.25)'
            }}
            transition={{ type: 'spring', stiffness: 460, damping: 22 }}
          >
            Résumé
          </motion.a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-full shrink-0"
            style={{ background: 'rgba(193,232,255,0.12)' }}
            aria-label="Toggle menu"
          >
            <span
              className="block w-4 h-[1.5px] bg-pale transition-all"
              style={{ transform: mobileOpen ? 'rotate(45deg) translate(2px,2px)' : '' }}
            />
            <span
              className="block w-4 h-[1.5px] bg-pale transition-all"
              style={{ opacity: mobileOpen ? 0 : 1 }}
            />
            <span
              className="block w-4 h-[1.5px] bg-pale transition-all"
              style={{ transform: mobileOpen ? 'rotate(-45deg) translate(2px,-2px)' : '' }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="mt-2 rounded-[22px] overflow-hidden"
            style={{
              background: 'rgba(4,18,42,0.95)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(193,232,255,0.16)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}
          >
            {NAV_ITEMS.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => handleNavClick(id)}
                className="w-full text-left px-5 py-3 font-sans font-semibold text-[15px] text-pale hover:text-white hover:bg-white/5 transition-colors"
              >
                {label}
              </button>
            ))}
            <div className="px-4 pb-4 pt-1">
              <a
                href="/resume.pdf"
                download
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center py-3 rounded-[30px] font-sans font-bold text-[14px] text-ink bg-pale"
              >
                Download Résumé
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {gameOpen && <KayakGame onClose={() => setGameOpen(false)} />}
    </header>
  );
}
