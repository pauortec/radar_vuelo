import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import type{ Observable } from 'rxjs';
import { map } from 'rxjs';

import { environment } from '../../environments/environment';
import type { Aeronave } from '../models/aeronave.model';
import type { Zona } from '../models/zona.model';
import { kmAMillasNauticas } from '../utils/conversiones';

interface RespuestaApi {
    ac?: Aeronave[];
}

@Injectable({
    providedIn: 'root',
})
export class VuelosService {
    constructor(private http: HttpClient) {}

    cargarAeronaves(zona: Zona, radioKm: number): Observable<Aeronave[]> {
        const radioEnMillas = kmAMillasNauticas(radioKm);
        const url = `${environment.urlBaseApi}/${zona.lat}/${zona.lon}/${radioEnMillas}`;

        return this.http.get<RespuestaApi>(url).pipe(
            map((respuesta) => respuesta.ac ?? [])
        );
    }
}