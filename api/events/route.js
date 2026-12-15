// ============================================================
// BACK-END: a "API" de eventos
// ------------------------------------------------------------
// Este arquivo imita EXATAMENTE o formato de uma Route Handler do Next.js
// (no Next ele ficaria em `app/api/events/route.js`).
// Cada função exportada tem o nome de um verbo HTTP, e o Next chama a
// função certa conforme o método da requisição:
//
//   GET    /api/events        -> lista todos      (Read)
//   POST   /api/events        -> cria um novo     (Create)
//   PUT    /api/events/:id    -> atualiza um      (Update)
//   DELETE /api/events/:id    -> apaga um         (Delete)
//
// No Spring Boot que você está estudando, isso seria um @RestController
// com @GetMapping, @PostMapping, @PutMapping e @DeleteMapping.
//
// Responsabilidade desta camada: receber a requisição, VALIDAR os dados,
// chamar a camada de dados (db.js) e devolver uma resposta HTTP com o
// status correto (200, 201, 400, 404...).
// ============================================================
import * as db from "../db.js";

// Validação simples: o back-end NUNCA confia só no front-end.
function validate(body) {
  const errors = [];
  if (!body?.name?.trim()) errors.push("Nome é obrigatório");
  if (!body?.date) errors.push("Data é obrigatória");
  if (!body?.theme) errors.push("Tema é obrigatório");
  return errors;
}

// GET /api/events
export async function GET() {
  return Response.json(db.findAll()); // status 200 (OK) é o padrão
}

// POST /api/events
export async function POST(request) {
  const body = await request.json(); // lê o JSON que o front mandou
  const errors = validate(body);
  if (errors.length) {
    return Response.json({ errors }, { status: 400 }); // 400 = Bad Request
  }
  const created = db.create({ name: body.name, date: body.date, theme: body.theme });
  return Response.json(created, { status: 201 }); // 201 = Created
}

// PUT /api/events/:id
export async function PUT(request, { params }) {
  const body = await request.json();
  const errors = validate(body);
  if (errors.length) return Response.json({ errors }, { status: 400 });

  const updated = db.update(params.id, { name: body.name, date: body.date, theme: body.theme });
  if (!updated) {
    return Response.json({ error: "Evento não encontrado" }, { status: 404 }); // 404 = Not Found
  }
  return Response.json(updated);
}

// DELETE /api/events/:id
export async function DELETE(_request, { params }) {
  const removed = db.remove(params.id);
  if (!removed) return Response.json({ error: "Evento não encontrado" }, { status: 404 });
  return new Response(null, { status: 204 }); // 204 = No Content (deu certo, sem corpo)
}
