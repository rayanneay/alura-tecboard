// ============================================================
// PÁGINA PRINCIPAL: junta tudo
// ------------------------------------------------------------
// No Next.js este arquivo seria `app/page.jsx` (com "use client" no
// topo, porque usa estado). Aqui no Vite ele é o App.jsx.
//
// Fluxo completo de um clique em "Criar evento":
//  1. CreateEventForm  -> chama onSubmit(form)
//  2. App (aqui)       -> chama addEvent(form) do hook
//  3. useEvents        -> chama eventService.createEvent(form)
//  4. eventService     -> fetch POST /api/events
//  5. api/events/route.js -> valida e salva via api/db.js
//  6. resposta 201 volta, o hook faz setEvents e a lista redesenha
// ============================================================
import { useState } from "react";
import "./App.css";
import { CreateEventForm } from "./components/CreateEventForm";
import { EventList } from "./components/EventList";
import { useEvents } from "./hooks/useEvents";

function App() {
  const { events, loading, error, addEvent, editEvent, removeEvent } = useEvents();

  // Qual evento está sendo editado agora (null = nenhum, modo "criar").
  const [editing, setEditing] = useState(null);

  // O formulário chama esta função; aqui decidimos se é criar ou editar.
  async function handleSubmit(data) {
    if (editing) {
      await editEvent(editing.id, data);
      setEditing(null); // volta para o modo "criar"
    } else {
      await addEvent(data);
    }
  }

  async function handleDelete(id) {
    // window.confirm abre a caixinha "OK / Cancelar" do navegador.
    if (window.confirm("Excluir este evento?")) {
      await removeEvent(id);
      if (editing?.id === id) setEditing(null);
    }
  }

  return (
    <main>
      <header>
        <img src="/logo-tecboard.png" alt="Tecboard"></img>
      </header>
      <section>
        <img src="/banner.png" alt=""></img>
      </section>

      <CreateEventForm
        key={editing?.id ?? "novo"}
        eventToEdit={editing}
        onSubmit={handleSubmit}
        onCancel={() => setEditing(null)}
      />

      {/* Renderização condicional: mostra uma coisa ou outra conforme o estado */}
      {loading && <p className="status">Carregando eventos...</p>}
      {error && <p className="status">Erro ao carregar: {error}</p>}
      {!loading && !error && (
        <EventList events={events} onEdit={setEditing} onDelete={handleDelete} />
      )}
    </main>
  );
}

export default App;
