# CRUD de eventos: como está organizado

Este guia explica o CRUD (Create, Read, Update, Delete) de eventos do Tecboard:
onde cada arquivo fica, o que ele faz e como os dados viajam da tela até o
"banco" e de volta.

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente http://localhost:5173).
A API sobe junto, no mesmo `npm run dev`, em `/api/events`.
Os eventos ficam salvos em `api/db.json`.

## Estrutura de pastas

```
alura-tecboard/
├── api/                         ← BACK-END (roda no Node, não no navegador)
│   ├── db.js                    ← camada de dados: lê/grava o db.json (CRUD "puro")
│   ├── db.json                  ← o "banco de dados" (um arquivo JSON)
│   ├── events/
│   │   └── route.js             ← a API: funções GET, POST, PUT, DELETE
│   └── vitePlugin.js            ← liga a API ao Vite (no Next isso não existe)
├── src/                         ← FRONT-END (roda no navegador)
│   ├── App.jsx                  ← a página: junta formulário + lista
│   ├── hooks/
│   │   └── useEvents.js         ← estado da lista + ações do CRUD
│   ├── services/
│   │   └── eventService.js      ← todas as chamadas fetch para a API
│   ├── themes.js                ← lista de temas (usada em 2 componentes)
│   └── components/
│       ├── CreateEventForm/     ← formulário de criar/editar
│       ├── EventList/           ← lista com botões Editar e Excluir
│       └── Button, List, ...    ← peças pequenas reutilizáveis
└── vite.config.js               ← registra o plugin da API
```

## O fluxo de dados (exemplo: criar um evento)

```
[Tela] CreateEventForm  — usuário digita; estado local `form` guarda os valores
   │  onSubmit(form)
   ▼
[Página] App.jsx  — decide: criar ou editar?
   │  addEvent(form)
   ▼
[Estado] useEvents.js  — chama o serviço e, se der certo, atualiza `events`
   │  eventService.createEvent(form)
   ▼
[Fetch] eventService.js  — fetch("POST /api/events", JSON)
   │  ─────────────── rede (HTTP) ───────────────
   ▼
[API] api/events/route.js  — valida; se faltou campo, responde 400
   │  db.create(...)
   ▼
[Dados] api/db.js  — grava no db.json e devolve o evento com id
   │
   ▲  resposta 201 + JSON do evento criado volta pelo mesmo caminho
   │  setEvents([...events, criado]) → o React redesenha a lista
```

Editar e excluir seguem exatamente o mesmo caminho, só mudam o verbo HTTP
(PUT / DELETE) e a função chamada em cada camada.

## Tabela: CRUD × HTTP × SQL

| Operação | Verbo HTTP | Rota              | Status de sucesso | SQL equivalente |
|----------|------------|-------------------|-------------------|-----------------|
| Create   | POST       | /api/events       | 201 Created       | INSERT          |
| Read     | GET        | /api/events       | 200 OK            | SELECT          |
| Update   | PUT        | /api/events/:id   | 200 OK            | UPDATE          |
| Delete   | DELETE     | /api/events/:id   | 204 No Content    | DELETE          |

Erros: **400** (dados inválidos), **404** (id não existe), **500** (erro no servidor).

## E no Next.js?

A organização foi pensada para ser quase igual à do Next (App Router):

| Aqui (React + Vite)        | No Next.js                         |
|----------------------------|------------------------------------|
| `src/App.jsx`              | `app/page.jsx` (com `"use client"`) |
| `api/events/route.js`      | `app/api/events/route.js` (mesmo código!) |
| `PUT/DELETE` com `params.id` | `app/api/events/[id]/route.js`   |
| `api/vitePlugin.js`        | não precisa: o Next já faz isso    |
| `src/hooks`, `src/services`, `src/components` | iguais, só mudam de pasta |

## E no Spring Boot (o back-end que você está estudando)?

| Aqui                       | Spring Boot                               |
|----------------------------|-------------------------------------------|
| `api/events/route.js`      | `EventController` (`@RestController`)     |
| validação em `route.js`    | `@Valid` + anotações no DTO               |
| `api/db.js`                | `EventRepository` (JPA)                   |
| `db.json`                  | banco de verdade (PostgreSQL, SQL Server…) |

O front-end não mudaria quase nada: bastaria trocar o `BASE_URL` em
`src/services/eventService.js` para o endereço da API Java. Esse é o ganho
de ter separado as camadas.

## Relação com a faculdade

- **Arquitetura em camadas / MVC:** componentes = View, hook = Controller do
  front, serviço + API + db = Model.
- **Banco de dados:** cada função de `db.js` corresponde a um comando SQL.
- **Redes / HTTP:** verbos, status codes e JSON como formato de troca.
- **Engenharia de software:** separação de responsabilidades (cada arquivo
  faz uma coisa) facilita manutenção e testes.
