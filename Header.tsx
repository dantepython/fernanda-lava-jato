'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, WhatsAppButton } from './Button';

const navLinks = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-300 ease-out
        ${isScrolled
          ? 'bg-white/95 dark:bg-gray-950/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
        }
      `}
      role="banner"
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Navegação principal">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold text-gray-900 dark:text-white"
            aria-label="Fernanda Lava Jato - Início"
          >
            <svg
              className="h-8 w-8 text-primary-600"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M19.79 7.46c-.11-.31-.35-.58-.67-.75l-1.69-1.01c-.32-.19-.69-.21-.99-.06-.62.32-1.02.94-1.02 1.64 0 .53.24 1.01.62 1.32l1.34 1.99c.17.25.19.58.06.84l-1.29 2.62c-.1.22.02.46.24.57.39.2.82.14 1.11-.13l1.6-1.52c.6-.57 1.48-.58 2.04-.01.31.31.43.73.33 1.11l-.87 3.24c-.06.22.1.44.3.54.37.18.77.07 1.01-.25l1.55-2.07c.39-.53.25-1.29-.31-1.69-1.21-.87-2.22-2.08-2.9-3.52zM11.93 15.87c-.69.53-1.63.54-2.2-.02l-1.61-1.52c-.54-.5-.8-.1-.8-.68 0-.25.1-.49.27-.66l1.43-2.04c-.46-.26-.86-.59-1.18-.96-.22-.25-.26-.61-.1-.89l1.29-2.62c.1-.21-.04-.47-.29-.63-.5-.32-1.07-.24-1.43.18l-1.34 1.99c-.27.41-.83.58-1.27.39-.3-.14-.55-.41-.66-.74l-1.69-1.01c-.31-.19-.62-.07-.8.27-.3.57-.32 1.23-.06 1.79l1.75 2.23c.18.24.37.5.54.78l1.34 1.99c.44.65 1.24.81 1.76.36.21-.18.37-.41.47-.66l.85-2.1c.2-.5.06-1.02-.36-1.36-.56-.45-1.22-.69-1.88-.69-.4 0-.78.1-1.12.29l-1.55 2.07c-.23.3-.05.69.4 1.04 1.58 1.23 2.84 2.72 3.7 4.46l.77 2.12c.11.3.38.5.68.44.25-.05.47-.23.55-.48l.74-2.07c.4-.31.75-.64 1.08-.97.05-.05.1-.1.15-.15l1.74-1.55c.35-.3.48-.75.29-1.11l-2.36-4.41c-.09-.18-.28-.32-.48-.36l-1.43 1.07c-.74.55-1.43 1.2-2.02 1.92l-1.03 1.65c-.52.84-1.27 1.37-2.11 1.64" />
            </svg>
            <span>Fernanda Lava Jato</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <WhatsAppButton size="sm" className="hidden sm:inline-flex">
              WhatsApp
            </WhatsAppButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="md:hidden overflow-hidden bg-white dark:bg-gray-950 border-t dark:border-gray-800"
            >
              <div className="py-4 space-y-3 px-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-4 border-t dark:border-gray-800">
                  <WhatsAppButton fullWidth size="md">
                    Falar no WhatsApp
                  </WhatsAppButton>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}