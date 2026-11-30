import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

import type { Aeronave } from '../../models/aeronave.model';
import type { Zona } from '../../models/zona.model';
import {
  esEmergencia,
  estadoVertical,
  kmAMillasNauticas,
} from '../../utils/conversiones';

@Component({
  selector: 'app-mapa-radar',
  templateUrl: './mapa-radar.component.html',
  styleUrls: ['./mapa-radar.component.scss'],
  imports: [CommonModule],
})
export class MapaRadarComponent {
  @Input() aeronaves: Aeronave[] = [];
  @Input() zona!: Zona;
  @Input() radioKm = 300;
  @Input() seleccionada: Aeronave | null = null;

  @Output() aeronaveSeleccionada = new EventEmitter<Aeronave>();

  readonly pathAvion =
    'M21 15.5l-8-5V4.5a1.5 1.5 0 0 0-3 0v6l-8 5v2l8-2.2V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-3.7l8 2.2z';

  readonly anillos = [0.25, 0.5, 0.75, 1];

  private calcularRadioPx(aeronave: Aeronave): number {
    const radioNM = kmAMillasNauticas(this.radioKm);
    if (radioNM <= 0) {
      return 0;
    }
    return Math.min((aeronave.dst ?? 0) / radioNM, 1) * 160;
  }

  calcularX(aeronave: Aeronave): number {
    const r = this.calcularRadioPx(aeronave);
    const dirRad = ((aeronave.dir ?? 0) * Math.PI) / 180;
    return 180 + r * Math.sin(dirRad);
  }

  calcularY(aeronave: Aeronave): number {
    const r = this.calcularRadioPx(aeronave);
    const dirRad = ((aeronave.dir ?? 0) * Math.PI) / 180;
    return 180 - r * Math.cos(dirRad);
  }

  calcularColor(aeronave: Aeronave): string {
    if (esEmergencia(aeronave)) {
      return '#ff6b6b';
    }

    const estado = estadoVertical(aeronave);
    if (estado === 'sube') {
      return '#4cd6a0';
    }
    if (estado === 'baja') {
      return '#ffc857';
    }
    if (estado === 'tierra') {
      return '#8fa0c4';
    }
    return '#4da3ff';
  }

  esSeleccionada(aeronave: Aeronave): boolean {
    return aeronave.hex === this.seleccionada?.hex;
  }

  kmDeAnillo(fraccion: number): number {
    return Math.round(this.radioKm * fraccion);
  }

  onClicAvion(aeronave: Aeronave): void {
    this.aeronaveSeleccionada.emit(aeronave);
  }
}