import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import type { OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonAccordion,
  IonAccordionGroup,
  IonBadge,
  IonButton,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonSkeletonText,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import { FranjaFiltroComponent } from '../componentes/franja-filtro/franja-filtro.component';
import { AEROLINEAS, NOMBRE_TIPO } from '../datos/zonas';
import type { Aeronave } from '../models/aeronave.model';
import { FiltrosService } from '../services/filtros.service';
import { VuelosService } from '../services/vuelos.service';
import { altitudMetros, estaEnTierra } from '../utils/conversiones';

export interface GrupoAerolinea {
  codigo: string;
  nombre: string;
  aeronaves: Aeronave[];
}

@Component({
  selector: 'app-aerolineas',
  templateUrl: 'aerolineas.page.html',
  styleUrls: ['aerolineas.page.scss'],
  imports: [
    CommonModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonAccordionGroup,
    IonAccordion,
    IonItem,
    IonLabel,
    IonList,
    IonSkeletonText,
    IonButton,
    IonBadge,
    IonChip,
    FranjaFiltroComponent,
    IonIcon,
  ],
})
export class AerolineasPage implements OnInit {
  listaAeronaves = signal<Aeronave[]>([]);
  cargando = signal(true);
  mensajeError = signal<string | null>(null);

  readonly NOMBRE_TIPO = NOMBRE_TIPO;
  readonly altitudMetros = altitudMetros;
  readonly estaEnTierra = estaEnTierra;

  constructor(
    private vuelosService: VuelosService,
    public filtros: FiltrosService
  ) {}

  ngOnInit(): void {
    this.cargarAeronaves();
  }

  ionViewWillEnter(): void {
    this.cargarAeronaves();
  }

  cargarAeronaves(): void {
    this.cargando.set(true);
    this.mensajeError.set(null);

    const zona = this.filtros.zonaSeleccionada();
    const radio = this.filtros.radioKm();

    this.vuelosService.cargarAeronaves(zona, radio).subscribe({
      next: (aeronaves) => {
        this.listaAeronaves.set(aeronaves);
        this.cargando.set(false);
      },
      error: () => {
        this.mensajeError.set(
          'No se pudieron cargar los vuelos. Revisá tu conexión e intentá de nuevo.'
        );
        this.cargando.set(false);
      },
    });
  }

  gruposAerolineas(): GrupoAerolinea[] {
    const casilleros: Record<string, GrupoAerolinea> = {};

    for (const aeronave of this.listaAeronaves()) {
      const codigoOACI = aeronave.flight?.trim().toUpperCase().slice(0, 3);
      const nombreDiccionario = codigoOACI ? AEROLINEAS[codigoOACI] : undefined;

      const clave = nombreDiccionario && codigoOACI ? codigoOACI : 'PRIV';
      const nombre = nombreDiccionario ?? 'Vuelo privado';

      if (!casilleros[clave]) {
        casilleros[clave] = {
          codigo: clave,
          nombre,
          aeronaves: [],
        };
      }

      casilleros[clave].aeronaves.push(aeronave);
    }

    return Object.values(casilleros).sort(
      (a, b) => b.aeronaves.length - a.aeronaves.length
    );
  }
}