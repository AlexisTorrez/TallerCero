import type { ImageMetadata } from 'astro';
import portaLapiceras from '../assets/models/porta-lapiceras.jpg';
import dragoncito from '../assets/models/dragoncito.jpg';
import macetaGeometrica from '../assets/models/maceta-geometrica.jpg';
import soporteCelular from '../assets/models/soporte-celular.jpg';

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
    id: 'porta-lapiceras',
    title: 'Porta lapiceras',
    width: '8 cm',
    height: '11 cm',
    image: portaLapiceras,
    alt: 'Porta lapiceras geométrico impreso en 3D',
    whatsappMessage: '¡Hola TallerCero! Quiero pedir el porta lapiceras impreso en 3D.',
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
  {
    id: 'maceta-geometrica',
    title: 'Maceta geométrica',
    width: '10 cm',
    height: '9 cm',
    image: macetaGeometrica,
    alt: 'Maceta geométrica impresa en 3D',
    whatsappMessage: '¡Hola TallerCero! Quiero pedir la maceta geométrica impresa en 3D.',
  },
  {
    id: 'soporte-celular',
    title: 'Soporte para celular',
    width: '7,5 cm',
    height: '10 cm',
    image: soporteCelular,
    alt: 'Soporte para celular impreso en 3D',
    whatsappMessage: '¡Hola TallerCero! Quiero pedir el soporte para celular impreso en 3D.',
  },
];

