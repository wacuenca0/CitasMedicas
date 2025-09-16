import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private usuarios = [
    { id: 1, username: 'cede', password: '123', rol: 'cede' },
    { id: 2, username: 'psicologo', password: '123', rol: 'psicologo' },
  ];

  private cursos = [
    {
      id: 1,
      nombre: 'Curso de Oficiales',
      fechaInicio: '2024-01-15',
      fechaFin: '2024-06-15',
      estado: 'Activo',
    },
  ];

  private catalogosCIE10 = [
    { codigo: 'F41.1', descripcion: 'Trastorno de ansiedad generalizada' },
    { codigo: 'F32.0', descripcion: 'Episodio depresivo leve' },
  ];

  constructor() {}

  getUsuarios() {
    return this.usuarios;
  }

  getCursos() {
    return this.cursos;
  }

  getCIE10() {
    return this.catalogosCIE10;
  }

  guardarEvaluacion(evaluacion: any) {
    const evaluaciones = JSON.parse(
      localStorage.getItem('evaluaciones') || '[]'
    );
    evaluaciones.push({ ...evaluacion, id: Date.now() });
    localStorage.setItem('evaluaciones', JSON.stringify(evaluaciones));
  }
}
