import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AcademicApiService } from '../../../services/academic-api.service';
import { TaskView } from '../../../models/task.model';

@Component({
  selector: 'app-route-detail-page',
  imports: [RouterLink],
  templateUrl: './route-detail.page.html',
})
export class RouteDetailPage {
  /*
   * Objetivo del ejercicio:
   * Leer parametros de ruta.
   *
   * Que debe completar el estudiante:
   * Actividad 1:
   * - Convertir routeId a numero y validar que sea un entero positivo.
   *
   * Actividad 2:
   * - Crear en AcademicApiService un metodo getTaskById(id).
   *
   * Actividad 3:
   * - Usar ese metodo para consultar un detalle real al backend.
   *
   * Pista:
   * ActivatedRoute permite acceder a snapshot.paramMap o params como Observable.
   *
   * Criterio de aceptacion:
   * - Si id no es valido, la pantalla debe mostrar un mensaje.
   * - Si el backend responde 404, se debe mostrar "No encontrado".
   */
  private readonly route = inject(ActivatedRoute);
  private readonly academicApi = inject(AcademicApiService);

  readonly task = signal<TaskView | null>(null);
  readonly loading = signal(false);
  readonly errorMessage = signal('');

  constructor() {
    const routeId = this.route.snapshot.paramMap.get('id');
    const taskId = Number(routeId);
    
    //console.log('Es: ', taskId);

    if(!Number.isInteger(taskId) || taskId <= 0) {
      this.errorMessage.set('La tarea no es valida');
      return;
    }

    //Si el id es valido, consultamos al backend
    this.loadTask(taskId);

  }

  private loadTask(id: number): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.task.set(null);

    this.academicApi.getTaskById(id).subscribe({
      next: (task) => {
        this.task.set(task);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Id de la tarea no es valido');
        this.loading.set(false);
      },
    });
  }

}
