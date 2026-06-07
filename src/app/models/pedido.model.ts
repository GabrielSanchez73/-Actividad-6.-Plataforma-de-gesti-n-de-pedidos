export interface Pedido {
  id: number;
  cliente: string;
  producto: string;
  cantidad: number;
  direccion: string;
  estado: 'Pendiente' | 'En Proceso' | 'Enviado' | 'Entregado';
  fechaCreacion: Date;
}

export const ESTADOS_PEDIDO = ['Pendiente', 'En Proceso', 'Enviado', 'Entregado'] as const;
