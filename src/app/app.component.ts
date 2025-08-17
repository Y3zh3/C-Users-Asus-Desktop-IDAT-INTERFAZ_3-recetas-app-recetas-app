import { Component } from '@angular/core';
import { LayoutComponent } from './shared/components/layout/layout.component';



@Component({
  selector: 'app-root',
  standalone: true, // Si estás usando Angular moderno
  imports: [LayoutComponent],       // Agrega los imports necesarios aquí
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = '';
}
