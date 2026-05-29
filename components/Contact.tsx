'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { siteContent } from '@/lib/siteContent';

const iconMap: Record<string, typeof Phone> = {
  phone: Phone,
  mail: Mail,
  'map-pin': MapPin,
};

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `New inquiry from ${formData.name}%0AEmail: ${formData.email}%0APhone: ${formData.phone}%0AMessage: ${formData.message}`;
    const whatsappUrl = `https://wa.me/${siteContent.contact.whatsapp}?text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const whatsappUrl = `https://wa.me/${siteContent.contact.whatsapp}?text=${encodeURIComponent(siteContent.contact.whatsappMessage)}`;

  return (
    <section id="contact" className="py-20 md:py-32 bg-heritage-brown">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-heritage-cream mb-4">
            {siteContent.contact_section.title}
          </h2>
          <p className="text-xl text-heritage-muted font-medium">
            {siteContent.contact_section.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <Card className="bg-heritage-cream border-none mb-8">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-heritage-brown font-semibold mb-2 block">
                      {siteContent.contact_section.formLabels.name}
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-white border-heritage-muted/30 text-heritage-brown"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-heritage-brown font-semibold mb-2 block">
                      {siteContent.contact_section.formLabels.email}
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-white border-heritage-muted/30 text-heritage-brown"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-heritage-brown font-semibold mb-2 block">
                      {siteContent.contact_section.formLabels.phone}
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="bg-white border-heritage-muted/30 text-heritage-brown"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-heritage-brown font-semibold mb-2 block">
                      {siteContent.contact_section.formLabels.message}
                    </Label>
                    <Textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="bg-white border-heritage-muted/30 text-heritage-brown resize-none"
                    />
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-heritage-terracotta-dark hover:bg-heritage-terracotta text-heritage-cream font-semibold"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    {siteContent.contact_section.formLabels.submit}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="text-center">
              <p className="text-heritage-muted mb-4">Or reach us directly via WhatsApp</p>
              <Button 
                asChild
                size="lg"
                className="bg-heritage-terracotta hover:bg-heritage-terracotta-dark text-heritage-cream font-semibold"
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            {siteContent.contact_section.info.map((item, index) => {
              const Icon = iconMap[item.icon] || Phone;
              return (
                <Card key={index} className="bg-heritage-cream border-none hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-heritage-terracotta/10 rounded-full">
                        <Icon className="w-6 h-6 text-heritage-terracotta-dark" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-bold text-heritage-brown mb-1">
                        {item.title}
                      </h3>
                      <p className="text-heritage-muted">
                        {item.content}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            <Card className="bg-heritage-cream border-none">
              <CardContent className="p-6">
                <h3 className="font-heading text-xl font-bold text-heritage-brown mb-4">
                  Business Hours
                </h3>
                <div className="space-y-2">
                  {siteContent.businessHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-heritage-brown font-medium">{schedule.day}</span>
                      <span className="text-heritage-muted">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
