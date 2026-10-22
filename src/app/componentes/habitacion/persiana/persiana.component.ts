import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-persiana',
  imports: [],
  templateUrl: './persiana.component.html',
  styleUrl: './persiana.component.css'
})
export class PersianaComponent {
   //imputs
  abrirCerrar = input<boolean>(false);
  estadoPersiana = output<'Bajada' | 'Subida'>();

  //propiedades componente
  conectada = false;

  //eventos
  onAbrirCerrar(){
    this.conectada = !this.conectada;
    this.estadoPersiana.emit(this.conectada ? 'Subida' : 'Bajada')
  }

}
