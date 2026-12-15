// ============================================================
// "COLA" entre o Vite e a nossa API
// ------------------------------------------------------------
// O Next.js já vem com servidor e roteamento de API prontos. O Vite não:
// ele só serve o front-end. Este plugin faz o papel que o Next faria
// sozinho: quando chega uma requisição em /api/events, ele chama a função
// GET/POST/PUT/DELETE certa de `api/events/route.js`.
//
// Você NÃO precisa mexer aqui para estudar o CRUD. Se um dia o projeto
// migrar para Next, este arquivo simplesmente deixa de existir.
// ============================================================
import * as eventsRoute from "./events/route.js";

// Lê o corpo da requisição (vem em pedaços, os "chunks").
function readBody(req) {
  return new Promise((resolve) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => resolve(data));
  });
}

export function apiRoutes() {
  return {
    name: "api-routes",
    configureServer(server) {
      server.middlewares.use("/api/events", async (req, res, next) => {
        // req.url aqui é o que vem DEPOIS de /api/events: "/" ou "/<id>"
        const id = req.url.split("?")[0].replace(/^\//, "") || undefined;
        const handler = eventsRoute[req.method];
        if (!handler) return next();

        // Monta um objeto Request (padrão da Web, o mesmo que o Next usa).
        const raw = await readBody(req);
        const request = new Request(`http://localhost${req.originalUrl}`, {
          method: req.method,
          headers: { "Content-Type": "application/json" },
          body: raw && req.method !== "GET" ? raw : undefined,
        });

        try {
          const response = await handler(request, { params: { id } });
          res.statusCode = response.status;
          res.setHeader("Content-Type", "application/json");
          res.end(await response.text());
        } catch (error) {
          res.statusCode = 500; // 500 = erro inesperado no servidor
          res.end(JSON.stringify({ error: error.message }));
        }
      });
    },
  };
}
