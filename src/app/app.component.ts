import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { ESTADOS_PEDIDO, Pedido } from './models/pedido.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    MatChipsModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  estados = ESTADOS_PEDIDO;
  filtroEstado = '';
  orden = 'fecha-desc';

  nuevoPedido = {
    cliente: '',
    producto: '',
    cantidad: 1,
    direccion: '',
  };

  pedidos: Pedido[] = [
    {
      id: 1,
      cliente: 'María López',
      producto: 'Laptop HP',
      cantidad: 1,
      direccion: 'Calle 10 #5-20, Bogotá',
      estado: 'Pendiente',
      fechaCreacion: new Date('2026-06-01'),
    },
    {
      id: 2,
      cliente: 'Carlos Ruiz',
      producto: 'Mouse inalámbrico',
      cantidad: 3,
      direccion: 'Av. Central 45, Medellín',
      estado: 'En Proceso',
      fechaCreacion: new Date('2026-06-03'),
    },
    {
      id: 3,
      cliente: 'Ana Torres',
      producto: 'Monitor 27"',
      cantidad: 2,
      direccion: 'Carrera 7 #12-30, Cali',
      estado: 'Enviado',
      fechaCreacion: new Date('2026-06-05'),
    },
    {
      id: 4,
      cliente: 'Pedro Gómez',
      producto: 'Teclado mecánico',
      cantidad: 1,
      direccion: 'Transversal 8 #90-11, Barranquilla',
      estado: 'Entregado',
      fechaCreacion: new Date('2026-06-06'),
    },
  ];

  columnas = ['id', 'cliente', 'producto', 'cantidad', 'direccion', 'estado', 'fecha', 'acciones'];

  get pedidosFiltrados(): Pedido[] {
    let lista = [...this.pedidos];
    if (this.filtroEstado) {
      lista = lista.filter((p) => p.estado === this.filtroEstado);
    }
    lista.sort((a, b) => {
      if (this.orden === 'fecha-desc') {
        return b.fechaCreacion.getTime() - a.fechaCreacion.getTime();
      }
      if (this.orden === 'fecha-asc') {
        return a.fechaCreacion.getTime() - b.fechaCreacion.getTime();
      }
      if (this.orden === 'estado') {
        return a.estado.localeCompare(b.estado);
      }
      return 0;
    });
    return lista;
  }

  crearPedido(): void {
    if (!this.nuevoPedido.cliente || !this.nuevoPedido.producto) {
      return;
    }
    const id = Math.max(...this.pedidos.map((p) => p.id), 0) + 1;
    this.pedidos.unshift({
      id,
      cliente: this.nuevoPedido.cliente,
      producto: this.nuevoPedido.producto,
      cantidad: this.nuevoPedido.cantidad,
      direccion: this.nuevoPedido.direccion,
      estado: 'Pendiente',
      fechaCreacion: new Date(),
    });
    this.nuevoPedido = { cliente: '', producto: '', cantidad: 1, direccion: '' };
  }

  actualizarEstado(pedido: Pedido, estado: Pedido['estado']): void {
    pedido.estado = estado;
  }

  colorEstado(estado: string): string {
    const map: Record<string, string> = {
      Pendiente: 'warn',
      'En Proceso': 'accent',
      Enviado: 'primary',
      Entregado: '',
    };
    return map[estado] ?? '';
  }
}
