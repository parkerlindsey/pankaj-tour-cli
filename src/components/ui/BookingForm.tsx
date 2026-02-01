import { useState } from 'react';
import { MapPin, Calendar, Clock, Car, Send } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { openWhatsApp } from '../../utils/whatsapp';
import { VEHICLES } from '../../utils/constants';

interface BookingFormProps {
  compact?: boolean;
  dark?: boolean;
}

export default function BookingForm({ compact = false, dark = false }: BookingFormProps) {
  const { t, isHindi } = useLanguage();
  const [formData, setFormData] = useState({
    pickup: '',
    destination: '',
    date: '',
    time: '',
    vehicle: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp({
      pickup: formData.pickup,
      destination: formData.destination,
      date: formData.date,
      time: formData.time,
      vehicle: formData.vehicle,
    });
  };

  const inputClass = `w-full px-4 py-3 rounded-lg border ${
    dark
      ? 'bg-white/10 border-white/20 text-white placeholder-gray-400 focus:border-gold-500'
      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-gold-500'
  } focus:ring-2 focus:ring-gold-500/20 outline-none transition-all`;

  const labelClass = `block text-sm font-medium mb-2 ${dark ? 'text-gray-300' : 'text-gray-700'}`;

  if (compact) {
    return (
      <form onSubmit={handleSubmit} className="flex flex-wrap gap-3">
        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-500" />
            <input
              type="text"
              placeholder={t('enterPickup')}
              value={formData.pickup}
              onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
              className={`${inputClass} pl-10`}
              required
            />
          </div>
        </div>
        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-500" />
            <input
              type="text"
              placeholder={t('enterDrop')}
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
              className={`${inputClass} pl-10`}
              required
            />
          </div>
        </div>
        <div className="w-full sm:w-auto">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-500" />
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className={`${inputClass} pl-10`}
              required
            />
          </div>
        </div>
        <button type="submit" className="btn-primary flex items-center gap-2">
          <Send className="w-4 h-4" />
          {t('bookNow')}
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>{t('pickupLocation')}</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-500" />
            <input
              type="text"
              placeholder={t('enterPickup')}
              value={formData.pickup}
              onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
              className={`${inputClass} pl-10`}
              required
            />
          </div>
        </div>
        <div>
          <label className={labelClass}>{t('dropLocation')}</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-500" />
            <input
              type="text"
              placeholder={t('enterDrop')}
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
              className={`${inputClass} pl-10`}
              required
            />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label className={labelClass}>{t('pickupDate')}</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-500" />
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className={`${inputClass} pl-10`}
              required
            />
          </div>
        </div>
        <div>
          <label className={labelClass}>{t('pickupTime')}</label>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-500" />
            <input
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className={`${inputClass} pl-10`}
              required
            />
          </div>
        </div>
        <div>
          <label className={labelClass}>{t('selectVehicle')}</label>
          <div className="relative">
            <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-500" />
            <select
              value={formData.vehicle}
              onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
              className={`${inputClass} pl-10 appearance-none cursor-pointer`}
              required
            >
              <option value="">{t('selectVehicle')}</option>
              {VEHICLES.map((vehicle) => (
                <option key={vehicle.id} value={vehicle.name}>
                  {isHindi ? vehicle.nameHindi : vehicle.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
        <Send className="w-5 h-5" />
        {t('submitBooking')}
      </button>
    </form>
  );
}
