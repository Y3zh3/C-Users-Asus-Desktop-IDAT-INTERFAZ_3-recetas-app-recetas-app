

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';  

@Component({
  selector: 'app-recipe-crud',
  standalone: true,           
  imports: [CommonModule, FormsModule], 
  templateUrl: './recipe-crud.component.html', 
  styleUrls: ['./recipe-crud.component.css']  
})
export class RecipeCrudComponent {
  

  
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
    }
  ];

  
  recetaEditando: any = null;

  
  formulario = {
    nombre: '',
    descripcion: '',
    imagen: ''
  };

  
  guardarReceta() {
    if (this.recetaEditando) {
      
      const index = this.recetas.findIndex(r => r.id === this.recetaEditando.id);
      
      this.recetas[index] = { ...this.recetaEditando, ...this.formulario };
      this.recetaEditando = null; 
    } else {
     
      const nuevoId = this.recetas.length ? Math.max(...this.recetas.map(r => r.id)) + 1 : 1;
  
      this.recetas.push({ id: nuevoId, ...this.formulario });
    }

    this.formulario = { nombre: '', descripcion: '', imagen: '' };
  }

  editarReceta(receta: any) {
    this.recetaEditando = receta;           
    this.formulario = { ...receta };       
  }

  
  eliminarReceta(id: number) {
    
    this.recetas = this.recetas.filter(r => r.id !== id);
  }

  cancelarEdicion() {
    this.recetaEditando = null; 
    
    this.formulario = { nombre: '', descripcion: '', imagen: '' };
 
  }
  
}
