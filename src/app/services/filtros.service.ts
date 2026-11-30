import { Injectable, signal } from '@angular/core';

import { ZONAS } from '../datos/zonas';
import type { Zona } from '../models/zona.model';

export type FiltroAltura = 'todos' | 'altos' | 'medios' | 'bajos';

@Injectable({
    providedIn: 'root',
})
export class FiltrosService {
    private _zonaSeleccionada = signal<Zona>(ZONAS[0]);
    private _radioKm = signal<number>(300);
    private _filtroAltura = signal<FiltroAltura>('todos');

    readonly zonaSeleccionada = this._zonaSeleccionada.asReadonly();
    readonly radioKm = this._radioKm.asReadonly();
    readonly filtroAltura = this._filtroAltura.asReadonly();

    cambiarZona(zona: Zona): void {
        this._zonaSeleccionada.set(zona);
    }

    cambiarRadioKm(km: number): void {
        this._radioKm.set(km);
    }

    cambiarFiltroAltura(valor: FiltroAltura): void {
        this._filtroAltura.set(valor);
    }
}