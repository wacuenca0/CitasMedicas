import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-evaluacion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './evaluacion.component.html',
  styleUrls: ['./evaluacion.component.css'],
})
export class EvaluacionComponent {
  searchTerm: string = '';
  pacienteSeleccionado: any = null;
  diagnostico: string = '';
  condicion: string = 'normal';
  respuestas: any = {};

  pacientes = [
    {
      id: 1,
      cedula: '0912345678',
      nombre: 'Luis Martínez',
      curso: 'Curso de Oficiales 2024',
    },
    {
      id: 2,
      cedula: '0923456789',
      nombre: 'Carlos Rodríguez',
      curso: 'Curso de Suboficiales',
    },
    {
      id: 3,
      cedula: '0934567890',
      nombre: 'Juan Pérez',
      curso: 'Curso de Especialización',
    },
  ];

  catalogosCIE10 = [
    { codigo: 'F41.1', descripcion: 'Trastorno de ansiedad generalizada' },
    { codigo: 'F32.0', descripcion: 'Episodio depresivo leve' },
    { codigo: 'F43.2', descripcion: 'Trastorno de adaptación' },
    { codigo: 'F60.3', descripcion: 'Trastorno de inestabilidad emocional' },
  ];

  camposFicha = [
    { name: 'motivo_consulta', label: 'Motivo de Consulta', type: 'text' },
    { name: 'historia_familiar', label: 'Historia Familiar', type: 'textarea' },
    {
      name: 'antecedentes_personales',
      label: 'Antecedentes Personales',
      type: 'textarea',
    },
    { name: 'examen_mental', label: 'Examen Mental', type: 'textarea' },
    {
      name: 'impresion_diagnostica',
      label: 'Impresión Diagnóstica',
      type: 'textarea',
    },
    { name: 'recomendaciones', label: 'Recomendaciones', type: 'textarea' },
  ];

  buscarPaciente() {
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      this.pacienteSeleccionado =
        this.pacientes.find(
          (p) =>
            p.cedula.includes(term) || p.nombre.toLowerCase().includes(term)
        ) || null;
    } else {
      this.pacienteSeleccionado = null;
    }
  }

  guardarEvaluacion() {
    const evaluacion = {
      paciente: this.pacienteSeleccionado,
      respuestas: this.respuestas,
      diagnostico: this.diagnostico,
      condicion: this.condicion,
      fecha: new Date(),
    };

    alert('Evaluación guardada exitosamente');
    console.log('Evaluación guardada:', evaluacion);

    this.respuestas = {};
    this.diagnostico = '';
    this.condicion = 'normal';
    this.pacienteSeleccionado = null;
    this.searchTerm = '';
  }

  generarPDF() {
    alert('Generando PDF de la evaluación...');
  }
}
