"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { useLocale } from "next-intl";
import { useNavLinks } from "./NavLinks";
interface MobileMenuProps {
  open: boolean;
  setOpen: (value: boolean) => void;
}

export default function MobileMenu({ open, setOpen }: MobileMenuProps) {
  const locale = useLocale();
  const links = useNavLinks();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur"
        >
          <motion.div
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            exit={{ y: -20 }}
            className="absolute right-0 top-0 h-full w-full bg-[#0B0F14] p-6"
          >
            <div className="flex justify-between text-white">
              <span className="font-bold">Menu</span>
              <button onClick={() => setOpen(false)}>
                <X />
              </button>
            </div>

            <nav className="mt-10 flex flex-col gap-6 text-white">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className="text-lg"
                >
                  {link.label}
                </a>
              ))}

              <Link
                href={locale === "en" ? "/ar" : "/en"}
                onClick={() => setOpen(false)}
                className="mt-6 w-fit rounded-md border px-4 py-2"
              >
                {locale === "en" ? "العربية" : "English"}
              </Link>
            </nav>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
