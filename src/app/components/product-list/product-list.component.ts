import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

export interface Product {
  id: number;
  name: string;
  price: number;
  image?: string;
  description?: string;
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  
  products: Product[] = [
    {
      id: 1,
      name: 'Ingredientes para Paella',
      price: 25.99,
      image: 'https://zenu.com.co/wp-content/uploads/2023/12/banner_paella_zenu.jpeg',
      description: 'Kit completo de ingredientes para preparar una auténtica paella española'
    },
    {
      id: 2,
      name: 'Especias Mexicanas',
      price: 15.50,
      image: 'https://elrestaurante.com/downloads/4093/download/89834449_m_normal_none.jpg?cb=82b69a1a53b67f548c6a266f70e13931',
      description: 'Mezcla de especias tradicionales mexicanas para tus recetas favoritas'
    },
    {
      id: 3,
      name: 'Kit de Repostería',
      price: 32.00,
      image: 'https://promart.vteximg.com.br/arquivos/ids/9129120-1000-1000/158194.jpg?v=638884750690600000',
      description: 'Todo lo necesario para hornear deliciosos postres caseros'
    },
    {
      id: 4,
      name: 'Aceite de Oliva Premium',
      price: 18.75,
      image: 'https://www.aceiteromeroverde.com/wp-content/uploads/2023/04/Aceite-de-oliva-premium-Romero-Verde-AOVE-verde-tienda-online.jpg',
      description: 'Aceite de oliva extra virgen de primera calidad'
    },
    {
      id: 5,
      name: 'Utensilios de Cocina',
      price: 45.99,
      image: 'https://media.istockphoto.com/id/476392316/es/foto/utensilios-de-cocina.jpg?s=612x612&w=0&k=20&c=pa0gNpD35YeDuvW57z-P2Z4PZ8AFwg0fay9kKK6Ds3E=',
      description: 'Set de utensilios profesionales para cocina'
    },
    {
      id: 6,
      name: 'Hierbas Aromáticas',
      price: 12.25,
      image: 'https://media.istockphoto.com/id/598931180/es/foto/albahaca-salvia-eneldo-y-hierbas-de-tomillo.jpg?s=612x612&w=0&k=20&c=wMLxrxoP_XkKsuwEr1v48nEEGFkTRnWKiIvYDOtwKSo=',
      description: 'Colección de hierbas frescas y aromáticas para condimentar'
    }
  ];

  constructor(private cartService: CartService) {}

  addToCart(product: Product): void {
    this.cartService.addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    });
    
    // Mostrar feedback visual
    this.showAddedToCartFeedback(product.name);
  }

  private showAddedToCartFeedback(productName: string): void {
    // Simple alert - en una app real usarías un toast o notification service
    alert(`${productName} agregado al carrito!`);
  }
}
