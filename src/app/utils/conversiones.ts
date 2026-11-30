import type { Aeronave } from '../models/aeronave.model';

const PUNTOS_CARDINALES_CORTOS = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'] as const;
const PUNTOS_CARDINALES_LARGOS = [
    'norte',
    'noreste',
    'este',
    'sureste',
    'sur',
    'suroeste',
    'oeste',
    'noroeste',
] as const;

const CODIGOS_EMERGENCIA = ['7500', '7600', '7700'] as const;

export function piesAMetros(pies: number): number {
    return Math.round(pies * 0.3048);
}

export function nudosAKmh(nudos: number): number {
    return Math.round(nudos * 1.852);
}

export function millasNauticasAKm(millasNauticas: number): number {
    return millasNauticas * 1.852;
}

export function kmAMillasNauticas(km: number): number {
    return km / 1.852;
}

export function puntoCardinalCorto(grados: number): string {
    const indice = Math.round(grados / 45) % 8;
    return PUNTOS_CARDINALES_CORTOS[indice];
}

export function puntoCardinalLargo(grados: number): string {
    const indice = Math.round(grados / 45) % 8;
    return PUNTOS_CARDINALES_LARGOS[indice];
}

export function estaEnTierra(aeronave: Aeronave): boolean {
    return aeronave.alt_baro === 'ground';
}

export function altitudMetros(aeronave: Aeronave): number {
    if (estaEnTierra(aeronave) || typeof aeronave.alt_baro !== 'number') {
        return 0;
    }
    return piesAMetros(aeronave.alt_baro);
}

export function estadoVertical(aeronave: Aeronave): 'sube' | 'baja' | 'nivelado' | 'tierra' {
    if (estaEnTierra(aeronave)) {
        return 'tierra';
    }
    if (aeronave.baro_rate === undefined) {
        return 'nivelado';
    }
    if (aeronave.baro_rate > 300) {
        return 'sube';
    }
    if (aeronave.baro_rate < -300) {
        return 'baja';
    }
    return 'nivelado';
}

export function esEmergencia(aeronave: Aeronave): boolean {
    if (!aeronave.squawk) {
        return false;
    }
    return CODIGOS_EMERGENCIA.includes(
        aeronave.squawk as (typeof CODIGOS_EMERGENCIA)[number]
    );
}

export function grupoAltura(aeronave: Aeronave): 'altos' | 'medios' | 'bajos' {
    const metros = altitudMetros(aeronave);
    if (metros > 9000) {
        return 'altos';
    }
    if (metros >= 3000) {
        return 'medios';
    }
    return 'bajos';
}