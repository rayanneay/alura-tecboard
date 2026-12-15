// ============================================================
// HOOK CUSTOMIZADO: guarda o ESTADO da lista e as ações do CRUD
// ------------------------------------------------------------
// Um hook é uma função que começa com "use" e usa outros hooks do React
// (useState, useEffect...). Ele separa a LÓGICA da TELA: os componentes
// só recebem os dados prontos e funções para chamar.
//
// Pensando em MVC (faculdade): o hook faz o papel de "Controller" do
// front, os componentes são a "View" e o serviço + API são o "Model".
// ============================================================
import { useEffect, useState } from "react";
import * as eventService from "../services/eventService";

export function useEvents() {
  // Estado = dados que, quando mudam, fazem o React redesenhar a tela.
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Carrega a lista ao abrir a página. O [] no final significa
  // "rode só uma vez, quando o componente aparecer".
  useEffect(() => {
    eventService
      .listEvents()
      .then(setEvents)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Cada ação: chama a API e, se deu certo, atualiza o estado local.
  // Assim a tela muda sem precisar buscar a lista inteira de novo.

  async function addEvent(data) {
    const created = await eventService.createEvent(data);
    setEvents((current) => [...current, created]); // adiciona no fim
  }

  async function editEvent(id, data) {
    const updated = await eventService.updateEvent(id, data);
    setEvents((current) => current.map((e) => (e.id === id ? updated : e))); // troca só o editado
  }

  async function removeEvent(id) {
    await eventService.deleteEvent(id);
    setEvents((current) => current.filter((e) => e.id !== id)); // tira da lista
  }

  return { events, loading, error, addEvent, editEvent, removeEvent };
}
