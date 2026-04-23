import { KPI } from '../types/KPI';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export async function fetchKpis(): Promise<KPI> {
  const response = await fetch(`${API_URL}/kpis`);
  if (!response.ok) {
    throw new Error('Failed to fetch KPIs');
  }
  return response.json();
}