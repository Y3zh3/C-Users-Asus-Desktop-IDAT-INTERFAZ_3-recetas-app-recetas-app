import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RecipeCrudComponent } from '../recipe-crud/recipe-crud.component'; // ✅ ruta corregida

@Component({
  selector: 'app-tables',
  standalone: true,
  imports: [CommonModule, FormsModule, RecipeCrudComponent], // ✅ ok
  templateUrl: './tables.component.html',
  styleUrls: ['./tables.component.css']
})
export class TablesComponent {
  recetas = [
    {
      id: 1,
      nombre: 'Arroz con Pollo',
      descripcion: 'Clásico plato peruano con arroz verde, pollo y arvejas.',
      imagen: 'https://i.imgur.com/52GhLrO.jpeg'
    },
    {
      id: 2,
      nombre: 'Ceviche',
      descripcion: 'Pescado fresco marinado en limón con cebolla y ají.',
      imagen: 'https://i.imgur.com/7eT2RwO.jpeg'
    },
    {
      id: 3,
      nombre: 'Lomo Saltado',
      descripcion: 'Trozos de carne salteados con cebolla, tomate y papas fritas.',
      imagen: 'https://i.imgur.com/5yUopIn.jpeg'
    },
    {
      id: 4,
      nombre: 'Ají de Gallina',
      descripcion: 'Guiso de gallina deshilachada con salsa cremosa de ají amarillo.',
      imagen: 'https://i.imgur.com/LA5Gvw5.jpeg'
    },
    {
      id: 5,
      nombre: 'Papa a la Huancaína',
      descripcion: 'Papas sancochadas con salsa de ají amarillo y queso fresco.',
      imagen: 'https://i.imgur.com/AzCQi5I.jpeg'
    },
    {
      id: 6,
      nombre: 'Causa Limeña',
      descripcion: 'Puré de papa amarilla relleno de pollo o atún con mayonesa.',
      imagen: 'https://i.imgur.com/SIGRVRV.jpeg'
    }
  ];

  trackById(index: number, item: any): number {
    return item.id;
  }

  agregarReceta(data: any) {
    const nuevaReceta = {
      id: this.recetas.length + 1,
      ...data
    };
    this.recetas.push(nuevaReceta);
  }
}
