import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule
  ]
})
export class DashboardPage {

  usuario: string = 'admin'; // Nombre del usuario logueado

  // Lista de accesos rápidos de ejemplo
  modulos = [
    { titulo: 'Perfil', icono: 'person-outline', color: 'primary' },
    { titulo: 'Ajustes', icono: 'settings-outline', color: 'secondary' },
    { titulo: 'Notificaciones', icono: 'notifications-outline', color: 'tertiary' },
    { titulo: 'Reportes', icono: 'document-text-outline', color: 'success' }
  ];

  constructor(private router: Router) { }

  cerrarSesion() {
    // Redirigir al login
    this.router.navigate(['/login']);
  }
}
