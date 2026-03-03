import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Empleado } from '../models/empleado';

@Injectable({ providedIn: 'root' })
export class EmpleadoService {

  private apiUrl = 'http://localhost:5222/api/empleado';

  constructor(private http: HttpClient) {}

  obtener(): Observable<Empleado[]> {
    return this.http.get<Empleado[]>(this.apiUrl);
  }

  insertar(emp: Empleado): Observable<any> {
    return this.http.post(this.apiUrl, emp);
  }

  actualizar(emp: Empleado): Observable<any> {
    return this.http.put(this.apiUrl, emp);
  }

  desactivar(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/desactivar`, {});
  }
}