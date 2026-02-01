const WHATSAPP_NUMBER = '919871293944';

interface BookingDetails {
  pickup?: string;
  destination?: string;
  date?: string;
  time?: string;
  vehicle?: string;
  name?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export function generateWhatsAppUrl(details: BookingDetails): string {
  let message = 'Hello Pankaj Tour and Travels!\n\n';

  if (details.name) {
    message += `Name: ${details.name}\n`;
  }
  if (details.phone) {
    message += `Phone: ${details.phone}\n`;
  }
  if (details.service) {
    message += `Service: ${details.service}\n`;
  }
  if (details.pickup) {
    message += `Pickup: ${details.pickup}\n`;
  }
  if (details.destination) {
    message += `Destination: ${details.destination}\n`;
  }
  if (details.date) {
    message += `Date: ${details.date}\n`;
  }
  if (details.time) {
    message += `Time: ${details.time}\n`;
  }
  if (details.vehicle) {
    message += `Vehicle: ${details.vehicle}\n`;
  }
  if (details.message) {
    message += `\nMessage: ${details.message}\n`;
  }

  message += '\nPlease provide me with the best rates.';

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

export function openWhatsApp(details: BookingDetails = {}): void {
  const url = generateWhatsAppUrl(details);
  window.open(url, '_blank');
}

export function getDirectWhatsAppUrl(): string {
  return `https://wa.me/${WHATSAPP_NUMBER}`;
}

export function getCallUrl(): string {
  return 'tel:+919871293944';
}

export function getSecondaryCallUrl(): string {
  return 'tel:+919682445000';
}
