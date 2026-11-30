import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonItem, IonLabel } from '@ionic/angular';

import { FiltrosService } from '../../services/filtros.service';

@Component({
  selector: 'app-franja-filtro',
  templateUrl: './franja-filtro.component.html',
  styleUrls: ['./franja-filtro.component.scss'],
  imports: [RouterLink, IonItem, IonLabel, IonButton],
})
export class FranjaFiltroComponent {
  constructor(public filtros: FiltrosService) {}
}