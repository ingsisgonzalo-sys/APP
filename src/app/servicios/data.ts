import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

// Definición de Interfaces
export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: string;
  avatar: string;
}

export interface Metrica {
  titulo: string;
  valor: string | number;
  incremento: string;
  icono: string;
}

export interface Actividad {
  id: number;
  descripcion: string;
  fecha: string;
  tipo: 'login' | 'sistema' | 'actualizacion';
}

@Injectable({
  providedIn: 'root'
})
export class DataService {

  // Usuario simulado actualmente activo
  private usuarioSubject = new BehaviorSubject<Usuario>({
    id: 1,
    nombre: 'Gonzalo Carba',
    email: 'gonzalo@ejemplo.com',
    rol: 'Administrador',
    avatar: 'https://ionicframework.com/docs/img/demos/avatar.xml'
  });

  // Métricas para el Dashboard
  private metricasSubject = new BehaviorSubject<Metrica[]>([
    { titulo: 'Usuarios Activos', valor: '1,240', incremento: '+12%', icono: 'people' },
    { titulo: 'Ventas del Mes', valor: '$8,450', incremento: '+8%', icono: 'cash' },
    { titulo: 'Proyectos', valor: '24', incremento: '+2', icono: 'folder' },
    { titulo: 'Rendimiento', valor: '98.5%', incremento: '+0.5%', icono: 'trending-up' }
  ]);

  // Lista de actividades recientes
  private actividadesSubject = new BehaviorSubject<Actividad[]>([
    { id: 1, descripcion: 'Inicio de sesión exitoso', fecha: 'Hace 5 min', tipo: 'login' },
    { id: 2, descripcion: 'Actualización de perfil realizada', fecha: 'Hace 2 horas', tipo: 'actualizacion' },
    { id: 3, descripcion: 'Sincronización del sistema completada', fecha: 'Ayer', tipo: 'sistema' }
  ]);

  constructor() { }

  // --- MÉTODOS PARA OBTENER DATOS (OBSERVABLES) ---

  getUsuario(): Observable<Usuario> {
    return this.usuarioSubject.asObservable();
  }

  getMetricas(): Observable<Metrica[]> {
    return this.metricasSubject.asObservable();
  }

  getActividades(): Observable<Actividad[]> {
    return this.actividadesSubject.asObservable();
  }

  // --- MÉTODOS PARA MODIFICAR EL ESTADO ---

  // Actualizar datos del usuario
  actualizarPerfil(nuevoPerfil: Partial<Usuario>) {
    const usuarioActual = this.usuarioSubject.value;
    this.usuarioSubject.next({ ...usuarioActual, ...nuevoPerfil });
  }

  // Agregar una nueva actividad
  agregarActividad(descripcion: string, tipo: 'login' | 'sistema' | 'actualizacion') {
    const actividadesActuales = this.actividadesSubject.value;
    const nuevaActividad: Actividad = {
      id: Date.now(),
      descripcion,
      fecha: 'Ahora mismo',
      tipo
    };
    this.actividadesSubject.next([nuevaActividad, ...actividadesActuales]);
  }
}
