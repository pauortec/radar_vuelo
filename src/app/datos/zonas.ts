import type { Zona } from '../models/zona.model';

export const ZONAS: Zona[] = [
  { nombre: 'Asunción', lat: -25.24, lon: -57.52 },
  { nombre: 'Ciudad del Este', lat: -25.51, lon: -54.61 },
  { nombre: 'Encarnación', lat: -27.33, lon: -55.87 },
  { nombre: 'Filadelfia', lat: -22.35, lon: -60.03 },
  { nombre: 'São Paulo', lat: -23.55, lon: -46.63 },
  { nombre: 'Buenos Aires', lat: -34.60, lon: -58.38 },
];

export const AEROLINEAS: Record<string, string> = {
  LAP: "Paraguayan Airlines",
  LAN: "LATAM",
  JES: "JetSMART",
  GLO: "GOL",
  ARG: "Aerolíneas Argentinas",
  AZU: "Azul"
};

export const NOMBRE_TIPO: Record<string, string> = {
  A320: "Airbus A320",
  A21N: "Airbus A321neo",
  B738: "Boeing 737-800",
  B789: "Boeing 787-9",
  E195: "Embraer 195",
  AT76: "ATR 72",
  A319: "Airbus A319",
  B77W: "Boeing 777-300ER",
  C25B: "Cessna Citation (jet privado)"
};
