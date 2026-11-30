import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import type { OnInit } from '@angular/core';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonItem,
  IonProgressBar,
  IonSkeletonText,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import { FranjaFiltroComponent } from '../componentes/franja-filtro/franja-filtro.component';
import { NOMBRE_TIPO } from '../datos/zonas';
import type { Aeronave } from '../models/aeronave.model';
import { FiltrosService } from '../services/filtros.service';
import { VuelosService } from '../services/vuelos.service';
import {
  altitudMetros,
  estaEnTierra,
  estadoVertical,
  grupoAltura,
  nudosAKmh,
} from '../utils/conversiones';

export interface ModeloResumen {
  codigo: string;
  nombre: string;
  cantidad: number;
}

@Component({
  selector: 'app-estadisticas',
  templateUrl: 'estadisticas.page.html',
  styleUrls: ['estadisticas.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonProgressBar,
    IonSkeletonText,
    IonButton,
    IonItem,
    FranjaFiltroComponent,
  ],
})
export class EstadisticasPage implements OnInit {
  listaAeronaves = signal<Aeronave[]>([]);
  cargando = signal(true);
  mensajeError = signal<string | null>(null);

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

  enAire(): Aeronave[] {
    return this.listaAeronaves().filter((aeronave) => !estaEnTierra(aeronave));
  }

  alturaPromedio(): number {
    const aeronavesEnAire = this.enAire();
    if (aeronavesEnAire.length === 0) {
      return 0;
    }
    const sumaAlturas = aeronavesEnAire.reduce(
      (acumulado, aeronave) => acumulado + altitudMetros(aeronave),
      0
    );
    return Math.round(sumaAlturas / aeronavesEnAire.length);
  }

  velocidadMaxima(): number {
    const aeronaves = this.listaAeronaves();
    if (aeronaves.length === 0) {
      return 0;
    }
    return Math.max(
      ...aeronaves.map((aeronave) => nudosAKmh(aeronave.gs ?? 0))
    );
  }

  conteoEstados(): {
    sube: number;
    baja: number;
    nivelado: number;
    tierra: number;
  } {
    const conteo = {
      sube: 0,
      baja: 0,
      nivelado: 0,
      tierra: 0,
    };

    for (const aeronave of this.listaAeronaves()) {
      const estado = estadoVertical(aeronave);
      conteo[estado] += 1;
    }

    return conteo;
  }

  conteoAlturas(): {
    altos: number;
    medios: number;
    bajos: number;
  } {
    const conteo = {
      altos: 0,
      medios: 0,
      bajos: 0,
    };

    for (const aeronave of this.listaAeronaves()) {
      const grupo = grupoAltura(aeronave);
      conteo[grupo] += 1;
    }

    return conteo;
  }

  topModelos(): ModeloResumen[] {
    const casilleros: Record<string, ModeloResumen> = {};

    for (const aeronave of this.listaAeronaves()) {
      const codigo = aeronave.t?.trim().toUpperCase() || 'DESC';
      const nombre = NOMBRE_TIPO[codigo] ?? codigo;

      if (!casilleros[codigo]) {
        casilleros[codigo] = {
          codigo,
          nombre,
          cantidad: 0,
        };
      }

      casilleros[codigo].cantidad += 1;
    }

    return Object.values(casilleros)
      .sort((a, b) => b.cantidad - a.cantidad)
      .slice(0, 5);
  }

  porcentaje(cantidad: number): number {
    const total = this.listaAeronaves().length;
    if (total === 0) {
      return 0;
    }
    return Math.round((cantidad * 100) / total);
  }
}