'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import { useNavLinks } from './NavLinks';
import MobileMenu from './MobileMenu';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const locale = useLocale();
  const links = useNavLinks();

  return (
    <>
      <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#0B0F14]/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          
          {/* Logo */}
          <Link href={`/${locale}`} className="text-lg font-bold">
            Ahmed Elsabbagh
          </Link>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-8 md:flex">
            {links.map(link => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-sm text-gray-300 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}

            {/* Language */}
            <Link
              href={locale === 'en' ? '/ar' : '/en'}
              className="rounded-md border border-white/10 px-3 py-1 text-sm hover:bg-white/5"
            >
              {locale === 'en' ? 'AR' : 'EN'}
            </Link>
          </nav>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden"
          >
            <Menu />
          </button>
        </div>
      </header>

      <MobileMenu open={open} setOpen={setOpen} />
    </>
  );
}
