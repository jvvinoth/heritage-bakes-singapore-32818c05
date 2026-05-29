import Image from 'next/image';
import { Coffee, Award, Heart } from 'lucide-react';
import { siteContent } from '@/lib/siteContent';

const iconMap = [Coffee, Award, Heart];

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-heritage-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-heritage-brown mb-4">
            {siteContent.about.title}
          </h2>
          <p className="text-xl text-heritage-muted font-medium">
            {siteContent.about.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=800&h=600&fit=crop"
              alt="Heritage Bakes bakery interior"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-6">
            {siteContent.about.paragraphs.map((paragraph, index) => (
              <p 
                key={index}
                className="text-lg text-heritage-brown leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-8">
          {siteContent.about.highlights.map((highlight, index) => {
            const Icon = iconMap[index] || Coffee;
            return (
              <div 
                key={index}
                className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-heritage-terracotta/10 rounded-full mb-4">
                  <Icon className="w-8 h-8 text-heritage-terracotta-dark" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-heritage-brown mb-2">
                  {highlight.title}
                </h3>
                <p className="text-heritage-muted">
                  {highlight.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
