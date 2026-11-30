import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import type { OnInit } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonSkeletonText,
  IonButton,
  IonAccordionGroup,
  IonAccordion,
  IonSelect,
  IonSelectOption,
  IonRange,
  IonSegment,
  IonSegmentButton,
} from '@ionic/angular';

import { MapaRadarComponent } from '../componentes/mapa-radar/mapa-radar.component';
import { ZONAS } from '../datos/zonas';
import type { Aeronave } from '../models/aeronave.model';
import type { Zona } from '../models/zona.model';
import { FiltrosService } from '../services/filtros.service';
import type { FiltroAltura } from '../services/filtros.service';
import { VuelosService } from '../services/vuelos.service';
import { grupoAltura } from '../utils/conversiones';

@Component({
  selector: 'app-radar',
  templateUrl: 'radar.page.html',
  styleUrls: ['radar.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    CommonModule,
    IonList,
    IonItem,
    IonLabel,
    IonSkeletonText,
    IonButton,
    IonAccordionGroup,
    IonAccordion,
    IonSelect,
    IonSelectOption,
    IonRange,
    IonSegment,
    IonSegmentButton,
    MapaRadarComponent,
  ],
})
export class RadarPage implements OnInit {
  listaAeronaves = signal<Aeronave[]>([]);
  cargando = signal(true);
  mensajeError = signal<string | null>(null);
  zonas = ZONAS;
  seleccion = signal<Aeronave | null>(null);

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

  aeronavesFiltradas(): Aeronave[] {
    const alturaSeleccionada = this.filtros.filtroAltura();
    const lista = this.listaAeronaves();
    if (alturaSeleccionada === 'todos') {
      return lista;
    }
    return lista.filter(
      (aeronave) => grupoAltura(aeronave) === alturaSeleccionada
    );
  }

  seleccionarAeronave(aeronave: Aeronave): void {
    this.seleccion.set(aeronave);
  }

  onCambioZona(zona: Zona): void {
    this.filtros.cambiarZona(zona);
    this.cargarAeronaves();
  }

  onCambioRadio(km: number | { lower: number; upper: number }): void {
    if (typeof km === 'number') {
      this.filtros.cambiarRadioKm(km);
      this.cargarAeronaves();
    }
  }

  onCambioAltura(valor: string | number | undefined): void {
    if (
      valor === 'todos' ||
      valor === 'altos' ||
      valor === 'medios' ||
      valor === 'bajos'
    ) {
      this.filtros.cambiarFiltroAltura(valor as FiltroAltura);
    }
  }
}