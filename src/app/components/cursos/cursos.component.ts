import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cursos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cursos.component.html',
  styleUrls: ['./cursos.component.css'],
})
export class CursosComponent {
  cursos: any[] = [
    {
      nombre: 'Curso Angular',
      fechaInicio: new Date(2024, 0, 15),
      fechaFin: new Date(2024, 1, 15),
      estado: 'Activo',
    },
    {
      nombre: 'Curso Spring Boot',
      fechaInicio: new Date(2024, 2, 10),
      fechaFin: new Date(2024, 3, 10),
      estado: 'Inactivo',
    },
  ];

  newCourse: any = {
    nombre: '',
    fechaInicio: '',
    fechaFin: '',
    estado: 'Activo',
  };

  showNewCourseForm = false;

  agregarCurso() {
    if (
      this.newCourse.nombre &&
      this.newCourse.fechaInicio &&
      this.newCourse.fechaFin
    ) {
      this.cursos.push({ ...this.newCourse });
      this.newCourse = {
        nombre: '',
        fechaInicio: '',
        fechaFin: '',
        estado: 'Activo',
      };
      this.showNewCourseForm = false;
    }
  }

  eliminarCurso(index: number) {
    this.cursos.splice(index, 1);
  }
}
