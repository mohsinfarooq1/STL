import React, { useState } from 'react';
import { STLLogo } from './STLLogo';
import { Menu, X, Phone, BookOpenCheck } from 'lucide-react';
import { CONTACT_INFO } from '../data/careData';
import { Button } from '@/src/components/ui/button';
import { Separator } from '@/src/components/ui/separator';

export type NavPageId =
  | 'home'
  | 'values'
  | 'case-studies'
  | 'feedback'
  | 'why-choose-us'
  | 'working-with-us'
  | 'faq'
  | 'about'
  | 'contact';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: NavPageId) => void;
  onOpenReferral: () => void;
  easyRead: boolean;
  setEasyRead: (val: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenReferral,
  easyRead,
  setEasyRead
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { label: string; page: NavPageId }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Our Mission', page: 'values' },
    { label: 'Why Choose Us', page: 'why-choose-us' },
    { label: 'Case Studies', page: 'case-studies' },
    { label: 'Feedback', page: 'feedback' },
    { label: 'Working With Us', page: 'working-with-us' },
    { label: 'FAQ', page: 'faq' },
    { label: 'Contact', page: 'contact' }
  ];

  const handleLinkClick = (page: NavPageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="bg-card/95 backdrop-blur-md border-b border-border sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-6">

          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center shrink-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-md"
            aria-label="Support to Lead Home"
          >
            <STLLogo variant="dark" size="sm" />
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 text-[13px] font-semibold text-muted-foreground">
            {navLinks.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.page}
                  type="button"
                  onClick={() => handleLinkClick(link.page)}
                  className={`relative py-2 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    isActive
                      ? 'text-primary border-primary font-bold'
                      : 'border-transparent hover:text-foreground'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Button
              type="button"
              size="sm"
              onClick={onOpenReferral}
              className="hidden sm:inline-flex"
            >
              Make a Referral
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-card border-t border-border px-4 pt-3 pb-5 shadow-lg">
          <div className="max-w-6xl mx-auto flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <Button
                  key={link.page}
                  type="button"
                  variant={isActive ? 'secondary' : 'ghost'}
                  onClick={() => handleLinkClick(link.page)}
                  className={`justify-start text-sm ${isActive ? 'text-primary font-bold' : ''}`}
                >
                  {link.label}
                </Button>
              );
            })}

            <Separator className="my-2" />

            <div className="flex flex-col gap-2 pt-1">
              <Button
                type="button"
                variant={easyRead ? 'amber' : 'secondary'}
                size="sm"
                onClick={() => setEasyRead(!easyRead)}
                className="w-full"
              >
                <BookOpenCheck className="w-3.5 h-3.5" />
                <span>Easy Read Mode: {easyRead ? 'ON' : 'OFF'}</span>
              </Button>

              <Button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReferral();
                }}
                className="w-full"
              >
                Make a Referral
              </Button>

              <Button type="button" variant="outline" size="sm" asChild className="w-full">
                <a href={`tel:${CONTACT_INFO.mobile}`} className="tabular-nums text-primary">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {CONTACT_INFO.mobileFormatted}</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
