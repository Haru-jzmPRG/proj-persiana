import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HabitacionComponent } from './componentes/habitacion/habitacion.component';
import { PersianaComponent } from './componentes/habitacion/persiana/persiana.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HabitacionComponent, PersianaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'projecto-persiana';

  //propiedades componente
  enchufado = false;
  estadoVivienda: 'Conectar' | 'Desconectar' = 'Conectar';

  //Eventos
  onDesconectar(){
    this.enchufado = false;
  }
  onConectar(){
    this.enchufado = true;
  }
  onCambiosEstadoVivienda(estado: 'Conectar' | 'Desconectar'){
    this.estadoVivienda = estado;
  }
}
