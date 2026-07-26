const API_BASE = 'http://localhost:3000/api/v1';

export interface RecipeSummary {
  id: string;
  name: string;
  imageUrl: string | null;
  difficulty: string;
  glassType: string;
  tasteProfile: string[];
  alcoholFeel: string;
  sceneTags: string[];
  budgetLevel: string;
  makeCount: number;
  avgRating: number;
  ratingCount: number;
  allergens: string[];
  creatorId: string;
  createdAt: string;
}

export interface RecipeDetail extends RecipeSummary {
  description: string | null;
  status: string;
  updatedAt: string;
}

export interface RecipeFullDetail {
  recipe: RecipeDetail;
  ingredients: Array<{
    id: string;
    name: string;
    category: string;
    amountMl: number;
    unit: string;
    abvPercent: number | null;
    isOptional: boolean;
    allergenTags: string[];
    nonAlcoholicSubstitute: string | null;
  }>;
  steps: Array<{
    id: string;
    stepNumber: number;
    instruction: string;
    imageUrl: string | null;
    durationSeconds: number | null;
    equipmentNeeded: string[];
    equipmentSubstitute: string | null;
    failurePoints: string | null;
  }>;
}

export async function fetchRecipes(page = 1, limit = 20): Promise<{ items: RecipeSummary[]; total: number }> {
  const res = await fetch(`${API_BASE}/recipes?page=${page}&limit=${limit}`);
  const data = await res.json();
  if (data.status !== 'ok') throw new Error(data.message);
  return data.data;
}

export async function fetchRecipeDetail(id: string): Promise<RecipeFullDetail> {
  const res = await fetch(`${API_BASE}/recipes/${id}`);
  const data = await res.json();
  if (data.status !== 'ok') throw new Error(data.message);
  return data.data;
}

export async function searchRecipes(query: string, filters?: Record<string, string>, page = 1, limit = 20): Promise<{ items: RecipeSummary[]; total: number }> {
  const params = new URLSearchParams({ q: query, page: String(page), limit: String(limit), ...filters });
  const res = await fetch(`${API_BASE}/recipes/search?${params}`);
  const data = await res.json();
  if (data.status !== 'ok') throw new Error(data.message);
  return data.data;
}
