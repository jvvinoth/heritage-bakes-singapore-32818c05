'use client';

import { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteContent } from '@/lib/siteContent';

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

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const whatsappUrl = `https://wa.me/${siteContent.contact.whatsapp}?text=${encodeURIComponent(siteContent.contact.whatsappMessage)}`;

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-heritage-brown/95 backdrop-blur-md shadow-lg' : 'bg-heritage-brown/90'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <button 
              onClick={() => scrollToSection('hero')}
              className="font-heading text-2xl font-bold text-heritage-cream hover:text-heritage-terracotta transition-colors"
            >
              {siteContent.businessName}
            </button>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-heritage-cream hover:text-heritage-terracotta transition-colors font-medium"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('menu')}
              className="text-heritage-cream hover:text-heritage-terracotta transition-colors font-medium"
            >
              Menu
            </button>
            <button 
              onClick={() => scrollToSection('gallery')}
              className="text-heritage-cream hover:text-heritage-terracotta transition-colors font-medium"
            >
              Gallery
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-heritage-cream hover:text-heritage-terracotta transition-colors font-medium"
            >
              Contact
            </button>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <a 
              href={`tel:${siteContent.contact.phone}`}
              className="flex items-center space-x-2 text-heritage-cream hover:text-heritage-terracotta transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">{siteContent.contact.phoneDisplay}</span>
            </a>
            <Button 
              asChild
              className="bg-heritage-terracotta-dark hover:bg-heritage-terracotta text-heritage-cream font-semibold"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
              </a>
            </Button>
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <Button 
              asChild
              size="sm"
              className="bg-heritage-terracotta-dark hover:bg-heritage-terracotta text-heritage-cream"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4" />
              </a>
            </Button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-heritage-cream hover:text-heritage-terracotta"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <button 
              onClick={() => scrollToSection('about')}
              className="block w-full text-left px-4 py-2 text-heritage-cream hover:text-heritage-terracotta hover:bg-heritage-brown-dark/50 transition-colors rounded"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('menu')}
              className="block w-full text-left px-4 py-2 text-heritage-cream hover:text-heritage-terracotta hover:bg-heritage-brown-dark/50 transition-colors rounded"
            >
              Menu
            </button>
            <button 
              onClick={() => scrollToSection('gallery')}
              className="block w-full text-left px-4 py-2 text-heritage-cream hover:text-heritage-terracotta hover:bg-heritage-brown-dark/50 transition-colors rounded"
            >
              Gallery
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-4 py-2 text-heritage-cream hover:text-heritage-terracotta hover:bg-heritage-brown-dark/50 transition-colors rounded"
            >
              Contact
            </button>
            <a 
              href={`tel:${siteContent.contact.phone}`}
              className="flex items-center space-x-2 px-4 py-2 text-heritage-cream hover:text-heritage-terracotta hover:bg-heritage-brown-dark/50 transition-colors rounded"
            >
              <Phone className="w-4 h-4" />
              <span>{siteContent.contact.phoneDisplay}</span>
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
