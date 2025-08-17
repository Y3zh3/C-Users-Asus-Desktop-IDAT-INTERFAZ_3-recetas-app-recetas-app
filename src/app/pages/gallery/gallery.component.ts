import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent {
  recetas = [
    {
      nombre: 'Arroz con Pollo',
      descripcion: 'Un plato tradicional peruano con arroz, pollo, arvejas y culantro.',
      imagen: 'https://i.imgur.com/52GhLrO.jpeg'
    },
    {
      nombre: 'Ceviche',
      descripcion: 'Pescado fresco marinado en jugo de limón con cebolla y ají.',
      imagen: 'https://i.imgur.com/7eT2RwO.jpeg'
    },
    {
      nombre: 'Escabeche de Pollo',
      descripcion: 'Salteado de carne con cebolla, tomate y papas fritas.',
      imagen: 'https://i.imgur.com/naUaQCj.jpeg'
    },
    {
      nombre: 'Ají de Gallina',
      descripcion: 'Delicioso guiso de gallina deshilachada con salsa de ají amarillo.',
      imagen: 'https://i.imgur.com/AzCQi5I.jpeg'
    },
    {
      nombre: 'Tallarines Verdes',
      descripcion: 'Tallarines con salsa de albahaca, queso y espinaca, servidos con bistec.',
      imagen: 'https://i.imgur.com/lstgvYJ.jpeg'
    },
    {
      nombre: 'Pollo a la Brasa',
      descripcion: 'Clásico pollo asado marinado con especias peruanas.',
      imagen: 'https://i.imgur.com/JxNbD6Y.jpeg'
    },
    {
      nombre: 'Papa a la Huancaína',
      descripcion: 'Rodajas de papa con salsa cremosa de ají amarillo y queso fresco.',
      imagen: 'https://i.imgur.com/LA5Gvw5.jpeg'
    },
    {
      nombre: 'Causa Limeña',
      descripcion: 'Plato frío de puré de papa relleno con pollo, atún o mariscos.',
      imagen: 'https://i.imgur.com/SIGRVRV.jpeg'
    },
     {
    nombre: 'Lomo Saltado',
    descripcion: 'Guiso de carne salteada con tomate, cebolla y papas fritas.',
    imagen: 'https://i.blogs.es/5620ff/lomo-saltado-dap/840_560.jpg'
  },
  {
    nombre: 'Anticuchos',
    descripcion: 'Brochetas de carne marinada con salsa especial y papas.',
    imagen: 'https://comedera.com/wp-content/uploads/sites/9/2022/03/Anticucho-shutterstock_185287433.jpg'
  },
  {
    nombre: 'Tacu Tacu',
    descripcion: 'Mezcla de arroz y frijoles refritos con carne o mariscos.',
    imagen: 'https://www.goya.com/wp-content/uploads/2023/10/tacu-tacu-peruvian-beans-and-rice.jpg'
  },
  {
    nombre: 'Pachamanca',
    descripcion: 'Comida tradicional cocida bajo tierra con hierbas y carnes.',
    imagen: 'https://cloudfront-us-east-1.images.arcpublishing.com/infobae/KJTTHTDYUZHIPL237BRI4GAQB4.jpg'
  }
  ];
  
}
