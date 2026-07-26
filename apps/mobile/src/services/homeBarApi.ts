const API_BASE = 'http://localhost:3000/api/v1';

export interface HomeBarItem {
  id: string;
  userId: string;
  ingredientName: string;
  category: string;
  status: 'available' | 'used_up';
  source: string;
  addedAt: string;
}

export async function fetchHomeBar(token: string): Promise<HomeBarItem[]> {
  const res = await fetch(`${API_BASE}/home-bar`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (data.status !== 'ok') throw new Error(data.message);
  return data.data;
}

export async function addItem(token: string, ingredientName: string, source: string, category?: string): Promise<HomeBarItem> {
  const res = await fetch(`${API_BASE}/home-bar/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ ingredientName, source, category }),
  });
  const data = await res.json();
  if (data.status !== 'ok') throw new Error(data.message);
  return data.data;
}

export async function updateItemStatus(token: string, id: string, status: 'available' | 'used_up'): Promise<void> {
  const res = await fetch(`${API_BASE}/home-bar/items/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ status }),
  });
  const data = await res.json();
  if (data.status !== 'ok') throw new Error(data.message);
}

export async function deleteItem(token: string, id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/home-bar/items/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (data.status !== 'ok') throw new Error(data.message);
}

export async function lookupBarcode(token: string, barcode: string): Promise<{ ingredientName: string; brandName: string; category: string } | null> {
  const res = await fetch(`${API_BASE}/home-bar/barcode/${barcode}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (data.status !== 'ok') throw new Error(data.message);
  return data.data;
}

export async function recognizeBottle(token: string, imageBase64: string): Promise<Array<{ ingredientName: string; brandName: string | null; confidence: number }>> {
  const res = await fetch(`${API_BASE}/home-bar/recognize`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ imageBase64 }),
  });
  const data = await res.json();
  if (data.status !== 'ok') throw new Error(data.message);
  return data.data;
}
