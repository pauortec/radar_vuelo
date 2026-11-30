import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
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
} from '@ionic/angular';

import type { Aeronave } from '../models/aeronave.model';
import { FiltrosService } from '../services/filtros.service';
import { VuelosService } from '../services/vuelos.service';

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
  ],
})
export class RadarPage implements OnInit {
  // Arranca vacía: todavía no pedimos nada a la API.
  listaAeronaves: Aeronave[] = [];
  // Arranca en true porque apenas se crea la pantalla, ya se está cargando.
  cargando = true;
  // null significa "no hay error". Si falla el pedido, acá va el texto a mostrar.
  mensajeError: string | null = null;

  // Angular crea una sola instancia de cada servicio y nos la "presta" acá.
  constructor(
    private vuelosService: VuelosService,
    private filtros: FiltrosService
  ) {}

  // Se ejecuta UNA sola vez, cuando la pantalla se crea por primera vez.
  ngOnInit(): void {
    this.cargarAeronaves();
  }

  // Se ejecuta cada vez que volvemos a esta pestaña (gancho propio de Ionic).
  // Así, si cambiaste la zona o el radio en otro momento, al volver se actualiza.
  ionViewWillEnter(): void {
    this.cargarAeronaves();
  }

  cargarAeronaves(): void {
    // Reiniciamos el estado antes de cada pedido nuevo (por si es un reintento).
    this.cargando = true;
    this.mensajeError = null;

    // Los signals de FiltrosService se leen llamándolos como si fueran funciones.
    const zona = this.filtros.zonaSeleccionada();
    const radio = this.filtros.radioKm();

    // subscribe() es como decir "avisame cuando tengas la respuesta".
    // next: llegaron los datos bien. error: algo falló (sin internet, etc).
    this.vuelosService.cargarAeronaves(zona, radio).subscribe({
      next: (aeronaves) => {
        this.listaAeronaves = aeronaves;
        this.cargando = false;
      },
      error: () => {
        this.mensajeError =
          'No se pudieron cargar los vuelos. Revisá tu conexión e intentá de nuevo.';
        this.cargando = false;
      },
    });
  }
}