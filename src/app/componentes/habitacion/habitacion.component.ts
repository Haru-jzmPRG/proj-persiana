import { Component , input, output} from '@angular/core';
import { PersianaComponent } from './persiana/persiana.component';

@Component({
  selector: 'app-habitacion',
  imports: [PersianaComponent],
  templateUrl: './habitacion.component.html',
  styleUrl: './habitacion.component.css'
})
export class HabitacionComponent {
  //imputs
  enchufada = input<boolean>(false);
  estadoVivienda = output<'Conectar' | 'Desconectar'>();

  //propiedades componente
  conectada = false;
  estadoPersiana: 'Bajada' | 'Subida' = 'Bajada';

  //eventos
  onConectarDesconectar(){
    this.conectada = !this.conectada;
    this.estadoVivienda.emit(this.conectada ? 'Desconectar' : 'Conectar')
  }

  onCambiosPersiana(estado: 'Bajada' | 'Subida'){
    this.estadoPersiana = estado;
  }
}
