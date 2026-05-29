import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { siteContent } from '@/lib/siteContent';

export function Footer() {
  return (
    <footer className="bg-heritage-brown-dark text-heritage-cream py-12 border-t border-heritage-terracotta/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-heading text-2xl font-bold text-heritage-terracotta mb-4">
              {siteContent.businessName}
            </h3>
            <p className="text-heritage-muted mb-4">
              {siteContent.footer.tagline}
            </p>
            <div className="flex space-x-4">
              <a 
                href={siteContent.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-heritage-terracotta/10 rounded-full flex items-center justify-center hover:bg-heritage-terracotta hover:text-heritage-cream transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href={siteContent.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-heritage-terracotta/10 rounded-full flex items-center justify-center hover:bg-heritage-terracotta hover:text-heritage-cream transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-bold text-heritage-cream mb-4">
              Contact
            </h4>
            <div className="space-y-3">
              <a 
                href={`tel:${siteContent.contact.phone}`}
                className="flex items-center space-x-2 text-heritage-muted hover:text-heritage-terracotta transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{siteContent.contact.phoneDisplay}</span>
              </a>
              <a 
                href={`mailto:${siteContent.contact.email}`}
                className="flex items-center space-x-2 text-heritage-muted hover:text-heritage-terracotta transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{siteContent.contact.email}</span>
              </a>
              <div className="flex items-start space-x-2 text-heritage-muted">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>{siteContent.contact.address}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-bold text-heritage-cream mb-4">
              Business Hours
            </h4>
            <div className="space-y-2">
              {siteContent.businessHours.map((schedule, index) => (
                <div key={index} className="text-heritage-muted text-sm">
                  <div className="font-medium text-heritage-cream">{schedule.day}</div>
                  <div>{schedule.hours}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-heritage-terracotta/20 pt-8 text-center">
          <p className="text-heritage-muted text-sm">
            {siteContent.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
