export interface Orden {
  id: number;
  planta_id: number;
  centro_id: number;
  producto: string;
  cantidad: number;
  fecha_creacion: string;
  estado: string;
}