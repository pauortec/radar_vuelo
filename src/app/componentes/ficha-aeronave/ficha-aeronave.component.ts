import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonIcon,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { close } from 'ionicons/icons';

import { AEROLINEAS, NOMBRE_TIPO } from '../../datos/zonas';
import type { Aeronave } from '../../models/aeronave.model';
import {
  altitudMetros,
  esEmergencia,
  estaEnTierra,
  estadoVertical,
  millasNauticasAKm,
  nudosAKmh,
  puntoCardinalCorto,
  puntoCardinalLargo,
} from '../../utils/conversiones';

@Component({
  selector: 'app-ficha-aeronave',
  templateUrl: './ficha-aeronave.component.html',
  styleUrls: ['./ficha-aeronave.component.scss'],
  imports: [
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonIcon,
  ],
})
export class FichaAeronaveComponent {
  @Input() aeronave!: Aeronave;
  @Output() cerrar = new EventEmitter<void>();

  readonly esEmergenciaFn = esEmergencia;
  readonly estaEnTierraFn = estaEnTierra;
  readonly estadoVerticalFn = estadoVertical;
  readonly altitudMetrosFn = altitudMetros;
  readonly nudosAKmhFn = nudosAKmh;
  readonly puntoCardinalCortoFn = puntoCardinalCorto;

  readonly etiquetaEstado = {
    sube: '▲ Subiendo',
    baja: '▼ Bajando',
    nivelado: '● Vuela parejo',
    tierra: 'En tierra',
  } as const;

  readonly fraseEstado = {
    sube: 'está subiendo (acaba de despegar o está ganando altura)',
    baja: 'está bajando (se prepara para aterrizar o cambia de altura)',
    nivelado: 'vuela parejo, sin subir ni bajar',
    tierra: 'está en tierra',
  } as const;

  constructor() {
    addIcons({ close });
  }

  nombreTipo(): string {
    const codigo = this.aeronave.t?.trim();
    if (!codigo) {
      return 'Desconocido';
    }
    return NOMBRE_TIPO[codigo] ?? codigo;
  }

  codigoAerolinea(): string | null {
    const indicativo = this.aeronave.flight?.trim().toUpperCase();
    if (!indicativo || indicativo.length < 3) {
      return null;
    }
    return indicativo.slice(0, 3);
  }

  nombreAerolinea(): string | null {
    const codigo = this.codigoAerolinea();
    if (!codigo) {
      return null;
    }
    return AEROLINEAS[codigo] ?? null;
  }

  fraseQuien(): string {
    const aerolinea = this.nombreAerolinea();
    if (!aerolinea) {
      return `Es un ${this.nombreTipo()}, un vuelo privado.`;
    }
    return `Es un ${this.nombreTipo()} de ${aerolinea}.`;
  }

  fraseComo(): string {
    if (estaEnTierra(this.aeronave)) {
      return 'Ahora mismo está en tierra, dentro de la zona.';
    }

    const metros = altitudMetros(this.aeronave).toLocaleString('es-PY');
    const rumboLargo = puntoCardinalLargo(this.aeronave.track ?? 0);
    const velocidadKmh = nudosAKmh(this.aeronave.gs ?? 0);
    const estado = estadoVertical(this.aeronave);

    return `Vuela a ${metros} m de altura, hacia el ${rumboLargo}, a ${velocidadKmh} km/h, y ${this.fraseEstado[estado]}.`;
  }

  distanciaKm(): number {
    return Math.round(millasNauticasAKm(this.aeronave.dst ?? 0));
  }

  onCerrar(): void {
    this.cerrar.emit();
  }
}