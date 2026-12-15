// ============================================================
// CAMADA DE SERVIÇO (front-end): conversa com a API via fetch
// ------------------------------------------------------------
// Toda chamada HTTP do front fica concentrada aqui. Vantagens:
//  - os componentes não precisam saber URL, método nem cabeçalho;
//  - se a API mudar (ex.: virar o Spring Boot em outra porta), você
//    altera só este arquivo.
//
// Fluxo de cada função:  monta a requisição -> fetch -> espera a resposta
// -> confere se deu certo (response.ok) -> converte o JSON -> devolve.
// ============================================================

const BASE_URL = "/api/events";

// Função auxiliar: se a API respondeu com erro (400, 404, 500...),
// transforma isso numa exceção para quem chamou tratar com try/catch.
async function handleResponse(response) {
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const message = body.errors?.join(", ") || body.error || "Erro na requisição";
    throw new Error(message);
  }
  // 204 (No Content) não tem corpo para converter.
  return response.status === 204 ? null : response.json();
}

// READ: busca a lista de eventos
export async function listEvents() {
  const response = await fetch(BASE_URL);
  return handleResponse(response);
}

// CREATE: envia um evento novo
export async function createEvent(event) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" }, // avisa que o corpo é JSON
    body: JSON.stringify(event), // objeto JS -> texto JSON
  });
  return handleResponse(response);
}

// UPDATE: substitui os dados de um evento existente
export async function updateEvent(id, event) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(event),
  });
  return handleResponse(response);
}

// DELETE: apaga um evento
export async function deleteEvent(id) {
  const response = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  return handleResponse(response);
}
