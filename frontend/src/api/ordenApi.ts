import { Orden } from '../types/Orden';
import { OrdenCreate } from '../types/OrdenCreate';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export async function fetchOrdenes(): Promise<Orden[]> {
  const response = await fetch(`${API_URL}/ordenes`);
  if (!response.ok) {
    throw new Error('Failed to fetch ordenes');
  }
  return response.json();
}

export async function createOrden(data: OrdenCreate): Promise<Orden> {
  const response = await fetch(`${API_URL}/ordenes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error('Failed to create orden');
  }
  return response.json();
}