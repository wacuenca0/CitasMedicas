import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  @Output() loginSuccess = new EventEmitter<any>();

  username: string = '';
  password: string = '';
  errorMessage: string = '';

  private users = [
    {
      id: 1,
      username: 'cede',
      password: '123',
      rol: 'cede',
      nombre: 'Usuario CEDE',
    },
    {
      id: 2,
      username: 'psicologo',
      password: '123',
      rol: 'psicologo',
      nombre: 'Dr. Pérez',
    },
    {
      id: 3,
      username: 'dsnd',
      password: '123',
      rol: 'dsnd',
      nombre: 'Administrador DSND',
    },
  ];

  onSubmit() {
    const user = this.users.find(
      (u) => u.username === this.username && u.password === this.password
    );

    if (user) {
      this.errorMessage = '';
      this.loginSuccess.emit(user);
    } else {
      this.errorMessage = 'Credenciales incorrectas. Intente nuevamente.';
    }
  }
}
