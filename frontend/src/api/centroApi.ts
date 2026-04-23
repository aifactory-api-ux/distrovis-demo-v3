import { CentroDistribucion } from '../types/CentroDistribucion';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export async function fetchCentros(): Promise<CentroDistribucion[]> {
  const response = await fetch(`${API_URL}/centros`);
  if (!response.ok) {
    throw new Error('Failed to fetch centros');
  }
  return response.json();
}