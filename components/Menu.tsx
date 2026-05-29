import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { siteContent } from '@/lib/siteContent';

export function Menu() {
  return (
    <section id="menu" className="py-20 md:py-32 bg-heritage-brown-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-heritage-cream mb-4">
            {siteContent.menu.title}
          </h2>
          <p className="text-xl text-heritage-muted font-medium">
            {siteContent.menu.subtitle}
          </p>
        </div>

        <div className="space-y-20">
          {siteContent.menu.categories.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h3 className="font-heading text-3xl md:text-4xl font-bold text-heritage-terracotta mb-10 text-center">
                {category.name}
              </h3>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {category.items.map((item, itemIndex) => (
                  <Card 
                    key={itemIndex}
                    className="bg-heritage-cream border-none overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-heading text-xl font-bold text-heritage-brown leading-tight flex-1">
                          {item.name}
                        </h4>
                        <span className="font-semibold text-heritage-terracotta-dark ml-2 whitespace-nowrap">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-heritage-muted text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
