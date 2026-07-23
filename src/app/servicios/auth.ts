import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }

  validar(usuario: string, clave: string): boolean {
    // Lógica básica de validación para pruebas
    return usuario === 'admin' && clave === '1234';
  }
}