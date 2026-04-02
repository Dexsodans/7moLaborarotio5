import { useEffect, useState } from "react";
import type { Character, ApiResponse } from "./services/characterService";
import { getCharacters } from "./services/characterService";
import CharacterCard from "./components/CharacterCard";
import "./App.css";

export default function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState<string | null>(null);
  const [page, setPage]             = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [status, setStatus] = useState<string>("");

  useEffect(() => {
    setLoading(true);
    setError(null);

    getCharacters(page, status)
      .then((data: ApiResponse) => {
        setCharacters(data.results);
        setTotalPages(data.info.pages);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [page, status]);

  return (
    <div className="app">

      <header className="app-header">
        <h1 className="app-title">Rick & Morty</h1>
        <p className="app-subtitle">Wubba lubba dub dub!</p>

        <select
          className="status-select"
          value={status}
          onChange={(e) => { setStatus(e.target.value); setPage(1); }}
        >
          <option value="">Todos</option>
          <option value="Alive">Vivos</option>
          <option value="Dead">Muertos</option>
          <option value="Unknown">Desconocido</option>
        </select>
      </header>


      {loading && <p className="app-message">Cargando personajes...</p>}
      {error   && <p className="app-message error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="grid">
            {characters.map((char, i) => (
              <div key={char.id} style={{ animationDelay: `${i * 0.05}s` }}>
                <CharacterCard character={char} />
              </div>
            ))}
          </div>

          <div className="pagination">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              ← Anterior
            </button>
            <span>Página {page} de {totalPages}</span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              Siguiente →
            </button>
          </div>
        </>
      )}
    </div>
  );
}