import { Planta } from '../types/Planta';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export async function fetchPlantas(): Promise<Planta[]> {
  const response = await fetch(`${API_URL}/plantas`);
  if (!response.ok) {
    throw new Error('Failed to fetch plantas');
  }
  return response.json();
}