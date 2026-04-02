import type { Character } from "../services/characterService";
import "./CharacterCard.css";

interface Props {
  character: Character;
}

const statusColor: Record<string, string> = {
  Alive: "#4ade80",
  Dead:  "#f87171",
  unknown: "#9ca3af",
};

export default function CharacterCard({ character }: Props) {
  return (
    <div className="card">
      <div className="card-img-wrapper">
        <img src={character.image} alt={character.name} className="card-img" />
        <span
          className="card-status"
          style={{ background: statusColor[character.status] }}
        />
      </div>
      <div className="card-body">
        <h2 className="card-name">{character.name}</h2>
        <p className="card-species">{character.species}</p>
        <p className="card-species">{character.gender}</p>
      </div>
    </div>
  );
}