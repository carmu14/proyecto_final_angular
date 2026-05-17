import { Component } from '@angular/core';
import { StudentView } from '../../models/student.model';
import { StudentCardComponent } from '../../shared/components/student-card/student-card.component';

@Component({
  selector: 'app-components-demo-page',
  imports: [StudentCardComponent],
  templateUrl: './components-demo.page.html',
})
export class ComponentsDemoPage {
  /*
   * Objetivo del ejercicio:
   * Practicar componente padre + componente hijo.
   *
   * Que debe completar el estudiante:
   * Actividad 1, nivel basico:
   * - Agregar un segundo output en StudentCardComponent llamado removeRequested.
   *
   * Actividad 2, nivel intermedio:
   * - Agregar un metodo para eliminar un estudiante de la lista.
   *
   * Actividad 3, nivel reto:
   * - Evitar eliminar si el estudiante esta activo y mostrar un mensaje.
   *
   * Criterio de aceptacion:
   * - El hijo no debe modificar la lista.
   * - El hijo solo debe emitir eventos.
   * - El padre debe decidir que hacer con la lista.
   */
  students: StudentView[] = [
    {
      id: 1,
      fullName: 'Ana Mora',
      email: 'ana.mora@example.com',
      active: true,
      activeLabel: 'Activo',
    },
    {
      id: 2,
      fullName: 'Luis Vega',
      email: 'luis.vega@example.com',
      active: false,
      activeLabel: 'Inactivo',
    },
  ];

  selectedStudent: StudentView | null = null;
  message = '';

  onStudentSelected(student: StudentView): void {
    this.selectedStudent = student;
    this.message = '';
  }

  onRemoveStudent(student: StudentView): void {
    //console.log("Se elimina o no");
    if (student.active) {
      this.message = 'No se puede eliminar un estudiante activo';
      return;
    }

    this.students = this.students.filter((item) => item.id !== student.id);
    this.message = 'Estudiante eliminado de forma correcta';

    if (this.selectedStudent?.id === student.id) {
      this.selectedStudent = null;
    }

  }
}
