import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { DataService, Usuario, Metrica, Actividad } from '../../servicios/data';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class DashboardPage implements OnInit {

  usuario!: Usuario;
  metricas: Metrica[] = [];
  actividades: Actividad[] = [];

  constructor(
    private dataService: DataService,
    private router: Router
  ) { }

  ngOnInit() {
    // Suscripción a la información del servicio centralizado
    this.dataService.getUsuario().subscribe({
      next: (user) => {
        this.usuario = user;
      },
      error: (err) => console.error('Error al obtener usuario:', err)
    });

    this.dataService.getMetricas().subscribe({
      next: (data) => {
        this.metricas = data;
      },
      error: (err) => console.error('Error al obtener métricas:', err)
    });

    this.dataService.getActividades().subscribe({
      next: (list) => {
        this.actividades = list;
      },
      error: (err) => console.error('Error al obtener actividades:', err)
    });

    // Registramos la visita al dashboard como una nueva actividad
    this.dataService.agregarActividad('Acceso al Dashboard de administración', 'sistema');
  }

  // Lógica completa de Cierre de Sesión
  cerrarSesion() {
    // 1. Registramos el evento en el historial de actividades
    this.dataService.agregarActividad('Cierre de sesión manual', 'login');

    // 2. Redirigimos al usuario a la pantalla de Login
    this.router.navigate(['/login']);
  }
}
