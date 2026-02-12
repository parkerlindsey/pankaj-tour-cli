import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/ui/PageHero';
import BookingForm from '../components/ui/BookingForm';
import { COMPANY_INFO, SERVICES } from '../utils/constants';
import { openWhatsApp, getCallUrl, getDirectWhatsAppUrl } from '../utils/whatsapp';
import { useSEO, SEO_DATA, generateBreadcrumbSchema } from '../utils/seo';

export default function Contact() {
  const { t, isHindi } = useLanguage();

  useSEO({
    ...SEO_DATA.contact,
    canonicalPath: '/contact',
    structuredData: generateBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ]),
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp({
      name: formData.name,
      phone: formData.phone,
      service: formData.service,
      message: formData.message,
    });
  };

  return (
    <>
      <PageHero
        titleKey="navContact"
        subtitleKey="contactSubtitle"
      />

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <a
                href={getCallUrl()}
                className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl hover:bg-gold-500 group transition-all"
              >
                <div className="w-14 h-14 bg-gold-500 rounded-xl flex items-center justify-center group-hover:bg-black transition-colors">
                  <Phone className="w-7 h-7 text-black group-hover:text-gold-500 transition-colors" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-black">{t('phone')}</h3>
                  <p className="text-gray-600 group-hover:text-black/70">{COMPANY_INFO.primaryPhone}</p>
                  <p className="text-gray-600 group-hover:text-black/70">{COMPANY_INFO.secondaryPhone}</p>
                </div>
              </a>

              <a
                href={getDirectWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-6 bg-green-50 rounded-2xl hover:bg-green-500 group transition-all"
              >
                <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center group-hover:bg-white transition-colors">
                  <MessageCircle className="w-7 h-7 text-white group-hover:text-green-500 transition-colors" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-white">WhatsApp</h3>
                  <p className="text-gray-600 group-hover:text-white/80">{COMPANY_INFO.whatsapp}</p>
                  <p className="text-sm text-green-600 group-hover:text-white/60">
                    {isHindi ? 'तुरंत जवाब' : 'Instant Response'}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl hover:bg-gold-500 group transition-all"
              >
                <div className="w-14 h-14 bg-gold-500 rounded-xl flex items-center justify-center group-hover:bg-black transition-colors">
                  <Mail className="w-7 h-7 text-black group-hover:text-gold-500 transition-colors" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-black">{t('email')}</h3>
                  <p className="text-gray-600 group-hover:text-black/70 break-all text-sm">{COMPANY_INFO.email}</p>
                </div>
              </a>

              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl hover:bg-gold-500 group transition-all"
              >
                <div className="w-14 h-14 bg-gold-500 rounded-xl flex items-center justify-center group-hover:bg-black transition-colors">
                  <MapPin className="w-7 h-7 text-black group-hover:text-gold-500 transition-colors" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-black">{t('address')}</h3>
                  <p className="text-gray-600 group-hover:text-black/70 text-sm">
                    {isHindi ? COMPANY_INFO.addressHindi : COMPANY_INFO.address}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl">
                <div className="w-14 h-14 bg-gold-500 rounded-xl flex items-center justify-center">
                  <Clock className="w-7 h-7 text-black" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{t('workingHours')}</h3>
                  <p className="text-gray-600">{t('workingHoursValue')}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-gray-50 rounded-2xl p-8">
                <h2 className="heading-md text-gray-900 mb-6">{t('sendMessage')}</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('yourName')} *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="input-field"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('yourPhone')} *
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="input-field"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('yourEmail')}
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('selectService')}
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="input-field"
                      >
                        <option value="">{t('selectService')}</option>
                        {SERVICES.map((service) => (
                          <option key={service.id} value={t(service.key as any)}>
                            {t(service.key as any)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('yourMessage')}
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={4}
                      className="input-field resize-none"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                    <Send className="w-5 h-5" />
                    {t('sendMessage')} via WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom mx-auto">
          <h2 className="heading-md text-gray-900 text-center mb-8">{t('quickBooking')}</h2>
          <div className="max-w-4xl mx-auto bg-white rounded-2xl p-8 shadow-lg">
            <BookingForm />
          </div>
        </div>
      </section>

      <section className="h-[500px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.5677!2d77.169728!3d28.654939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03c47c357b39%3A0xd0e6caf97c91933!2sPankaj%20tour%20and%20travels!5e0!3m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Pankaj Tour and Travels Location"
        />
      </section>
    </>
  );
}
