import type { ImageMetadata } from 'astro';
import estucheCorazon from '../assets/models/estuche-corazon.jpg';
import dragoncito from '../assets/models/dragoncito.jpg';

export const BRAND_NAME = 'TallerCero';

/**
 * Reemplazá este número por tu WhatsApp real con código de país (sin +, sin espacios ni guiones).
 * Ejemplo Argentina: 5491123456789
 */
export const WHATSAPP_NUMBER = '5491160247915';

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface PrintedModel {
  id: string;
  title: string;
  width: string;
  height: string;
  image: ImageMetadata;
  alt: string;
  whatsappMessage: string;
}

export const MODELS: PrintedModel[] = [
  {
    id: 'estuche-corazon',
    title: 'Estuche de corazón',
    width: '7 cm',
    height: '4 cm',
    image: estucheCorazon,
    alt: 'Estuche de corazón impreso en 3D',
    whatsappMessage: '¡Hola TallerCero! Quiero pedir el estuche de corazón impreso en 3D.',
  },
  {
    id: 'dragoncito',
    title: 'Dragoncito',
    width: '6 cm',
    height: '6,5 cm',
    image: dragoncito,
    alt: 'Dragoncito impreso en 3D',
    whatsappMessage: '¡Hola TallerCero! Quiero pedir el dragoncito impreso en 3D.',
  },
];
