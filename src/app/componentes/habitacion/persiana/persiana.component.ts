import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-persiana',
  imports: [],
  templateUrl: './persiana.component.html',
  styleUrl: './persiana.component.css'
})
export class PersianaComponent {
  abrirCerrar = input<boolean>(false);
  estadoPersiana = output<'Bajada' | 'Subida'>();

  conectada = false;

  onAbrirCerrar(){
    this.conectada = !this.conectada;
    this.estadoPersiana.emit(this.conectada ? 'Subida' : 'Bajada')
  }

}
