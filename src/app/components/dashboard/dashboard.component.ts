import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent {
  @Input() user: any;

  stats = {
    cursosActivos: 3,
    pacientesPendientes: 12,
    evaluacionesHoy: 5,
    seguimientosPendientes: 8,
  };

  recentActivities = [
    {
      action: 'Nueva evaluación',
      patient: 'Luis Martínez',
      time: 'Hace 2 horas',
    },
    {
      action: 'Curso creado',
      details: 'Curso de Oficiales 2024',
      time: 'Hace 5 horas',
    },
    {
      action: 'Seguimiento completado',
      patient: 'Carlos Rodríguez',
      time: 'Ayer',
    },
    {
      action: 'Psicólogo asignado',
      details: 'Dra. García al Curso de Suboficiales',
      time: 'Ayer',
    },
  ];

  navigateTo(destination: string) {
    alert(`Navegando a: ${destination}`);
  }
}
