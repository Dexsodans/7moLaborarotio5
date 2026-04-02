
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

export const getCharacters = async (page: number): Promise<ApiResponse> => {
  const res = await fetch(`${BASE_URL}/characters/?page=${page}`);
  if (!res.ok) throw new Error("Error al cargar personajes");
  return res.json();
};