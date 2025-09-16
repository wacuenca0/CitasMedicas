import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { CursosComponent } from './components/cursos/cursos.component';
import { EvaluacionComponent } from './components/evaluacion/evaluacion.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    LoginComponent,
    DashboardComponent,
    CursosComponent,
    EvaluacionComponent,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  isLoggedIn = false;
  currentUser: any = null;
  currentView: string = 'dashboard';

  setLoginStatus(status: boolean, user: any = null) {
    this.isLoggedIn = status;
    this.currentUser = user;
  }

  setCurrentView(view: string) {
    this.currentView = view;
  }

  logout() {
    this.isLoggedIn = false;
    this.currentUser = null;
    this.currentView = 'dashboard';
  }
}
