import Image from 'next/image';
import { siteContent } from '@/lib/siteContent';

export function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-32 bg-heritage-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-heritage-brown mb-4">
            {siteContent.gallery.title}
          </h2>
          <p className="text-xl text-heritage-muted font-medium">
            {siteContent.gallery.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {siteContent.gallery.images.map((image, index) => (
            <div 
              key={index}
              className="relative h-64 md:h-80 overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-heritage-brown/0 group-hover:bg-heritage-brown/20 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
