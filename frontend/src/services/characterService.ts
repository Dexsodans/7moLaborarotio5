
export interface Character {
  id: number;
  name: string;
  image: string;
  status: "Alive" | "Dead" | "unknown";
  species: string;
  gender: string;
}

export interface ApiResponse {
  info: { count: number; pages: number; next: string | null; prev: string | null; };
  results: Character[];
}

const BASE_URL = "http://127.0.0.1:8000/api";

export const getCharacters = async (page = 1, status = ""): Promise<ApiResponse> => {
  const params = new URLSearchParams({ page: String(page) });
  if (status) params.append("status", status);

  const res = await fetch(`${BASE_URL}/characters/?${params}`);
  if (!res.ok) throw new Error("Error al cargar personajes");
  return res.json();
};