import { Component, OnInit, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmpleadoService } from '../../services/empleado.service';
import { Empleado } from '../../models/empleado';

@Component({
  selector: 'app-lista-empleados',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lista-empleados.html',
  styleUrl: './lista-empleados.css'
})
export class ListaEmpleadosComponent implements OnInit {

  empleados: Empleado[] = [];
  empleadosFiltrados: Empleado[] = [];
  nuevoEmpleado: Empleado = this.empleadoVacio();
  mostrarFormulario = false;
  textoBusqueda = '';

  constructor(
    private service: EmpleadoService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.cargarEmpleados();
    }
  }

  cargarEmpleados(): void {
    this.service.obtener().subscribe({
      next: (data) => { this.empleados = data; this.empleadosFiltrados = data; },
      error: (err) => alert('Error al cargar: ' + err.message)
    });
  }

  buscar(): void {
    const texto = this.textoBusqueda.toLowerCase();
    this.empleadosFiltrados = this.empleados.filter(e =>
      e.nombre.toLowerCase().includes(texto)
    );
  }

  abrirFormulario(emp?: Empleado): void {
    this.nuevoEmpleado = emp ? { ...emp } : this.empleadoVacio();
    this.mostrarFormulario = true;
  }

  cerrarFormulario(): void {
    this.mostrarFormulario = false;
  }

  guardar(): void {
    if (this.nuevoEmpleado.id === 0) {
      this.service.insertar(this.nuevoEmpleado).subscribe({
        next: () => { alert('Empleado insertado'); this.cargarEmpleados(); this.cerrarFormulario(); },
        error: (err) => alert('Error: ' + err.message)
      });
    } else {
      this.service.actualizar(this.nuevoEmpleado).subscribe({
        next: () => { alert('Empleado actualizado'); this.cargarEmpleados(); this.cerrarFormulario(); },
        error: (err) => alert('Error: ' + err.message)
      });
    }
  }

  desactivar(id: number): void {
    if (confirm('¿Desactivar este empleado?')) {
      this.service.desactivar(id).subscribe({
        next: () => { alert('Desactivado correctamente'); this.cargarEmpleados(); },
        error: (err) => alert('Error: ' + err.message)
      });
    }
  }

  empleadoVacio(): Empleado {
  return { id: 0, nombre: '', cedula: '', departamento: '', fechaIngreso: '', sueldo: 0, descuento: 0 };
}
}