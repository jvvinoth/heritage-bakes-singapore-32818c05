'use client';

import Image from 'next/image';
import { MessageCircle, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteContent } from '@/lib/siteContent';

export function Hero() {
  const whatsappUrl = `https://wa.me/${siteContent.contact.whatsapp}?text=${encodeURIComponent(siteContent.contact.whatsappMessage)}`;

  const scrollToMenu = () => {
    const element = document.getElementById('menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1920&h=1080&fit=crop"
          alt="Artisan croissants and pastries"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-heritage-brown-dark/70 via-heritage-brown/60 to-heritage-brown-dark/80" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-heritage-cream mb-6 leading-tight">
          {siteContent.hero.headline}
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl text-heritage-cream/90 mb-10 max-w-3xl mx-auto leading-relaxed">
          {siteContent.hero.subheadline}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            asChild
            size="lg"
            className="bg-heritage-terracotta-dark hover:bg-heritage-terracotta text-heritage-cream font-semibold text-lg px-8 py-6 h-auto"
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5 mr-2" />
              {siteContent.hero.cta}
            </a>
          </Button>
          <Button 
            onClick={scrollToMenu}
            size="lg"
            variant="outline"
            className="bg-transparent border-2 border-heritage-cream text-heritage-cream hover:bg-heritage-cream hover:text-heritage-brown font-semibold text-lg px-8 py-6 h-auto"
          >
            {siteContent.hero.ctaSecondary}
          </Button>
        </div>
      </div>

      <button
        onClick={scrollToMenu}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 text-heritage-cream hover:text-heritage-terracotta transition-colors animate-bounce"
        aria-label="Scroll to menu"
      >
        <ChevronDown className="w-10 h-10" />
      </button>
    </section>
  );
}
