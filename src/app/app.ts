import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListaEmpleadosComponent } from './components/lista-empleados/lista-empleados.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ListaEmpleadosComponent],
  template: `<app-lista-empleados></app-lista-empleados>`
})
export class App {}