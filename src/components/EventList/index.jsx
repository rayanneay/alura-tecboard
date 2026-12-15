// ============================================================
// LISTA DE EVENTOS: mostra os dados (Read) e tem os botões de
// Editar (Update) e Excluir (Delete).
// ------------------------------------------------------------
// Componente "burro" (só apresentação): recebe tudo por props e avisa
// o pai quando o usuário clica. Quem fala com a API é o hook.
// ============================================================
import "./eventList.style.css";
import { Button } from "../Button";
import { themeLabel } from "../../themes";

export function EventList({ events, onEdit, onDelete }) {
  if (events.length === 0) {
    return <p className="event-list__empty">Nenhum evento cadastrado ainda.</p>;
  }

  return (
    <ul className="event-list">
      {/* .map transforma cada objeto do array em um <li> na tela */}
      {events.map((event) => (
        <li key={event.id} className="event-list__item">
          <div>
            <strong>{event.name}</strong>
            <span>
              {/* data vem como "2027-01-20"; exibimos no formato brasileiro */}
              {event.date.split("-").reverse().join("/")} · {themeLabel(event.theme)}
            </span>
          </div>
          <div className="event-list__actions">
            <Button type="button" variant="secondary" onClick={() => onEdit(event)}>
              Editar
            </Button>
            <Button type="button" variant="danger" onClick={() => onDelete(event.id)}>
              Excluir
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
