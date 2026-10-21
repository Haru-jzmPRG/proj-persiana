import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HabitacionComponent } from './components/habitacion/habitacion.component';
import { PersianaComponent } from './components/habitacion/persiana/persiana.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HabitacionComponent, PersianaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'proj-persiana';
}
