import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css']
})
export class UserProfileComponent {
  recetas = [
      {
    id: 1,
    nombre: 'Anticuchos',
    descripcion: 'Brochetas de corazón de res sazonadas con ají panca y especias, servidas con papa y salsa de ají.',
    imagen: 'https://i.imgur.com/AHw8zYE.jpeg'
  },
  {
    id: 2,
    nombre: 'Arroz con Mariscos',
    descripcion: 'Delicioso arroz sazonado con mariscos variados, ajíes y un toque de cilantro.',
    imagen: 'https://i.imgur.com/HI4MxvK.jpeg'
  },
  {
    id: 3,
    nombre: 'Papa a la Huancaína',
    descripcion: 'Rodajas de papa con salsa cremosa de ají amarillo, queso fresco y aceitunas.',
    imagen: 'https://i.blogs.es/ad7abb/papas_a_la_huancaina/840_560.jpeg'
  },
  {
    id: 4,
    nombre: 'Causa Limeña',
    descripcion: 'Plato frío hecho con puré de papa amarilla, relleno de pollo, atún o mariscos.',
    imagen: 'https://blog.renaware.com/wp-content/uploads/2024/04/Causa-Limena-02.jpg'
  }
  ];
}
