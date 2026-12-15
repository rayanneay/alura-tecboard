// ============================================================
// CAMADA DE DADOS ("banco de dados" de mentirinha)
// ------------------------------------------------------------
// Num projeto real, aqui entraria um banco (PostgreSQL, SQL Server...)
// acessado via ORM (Prisma no Node, JPA/Hibernate no Spring Boot).
// Para estudar, guardamos os eventos num arquivo JSON: assim os dados
// continuam lá mesmo se você reiniciar o `npm run dev`.
//
// Na faculdade: isso é a "persistência". As 4 funções abaixo são o CRUD
// puro e equivalem a SELECT, INSERT, UPDATE e DELETE no SQL.
// ============================================================
import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

// Caminho do arquivo onde os eventos ficam salvos (api/db.json).
const DB_FILE = path.resolve("api", "db.json");

// Lê o arquivo inteiro e devolve a lista de eventos.
function readAll() {
  if (!fs.existsSync(DB_FILE)) return [];
  return JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
}

// Sobrescreve o arquivo com a lista nova.
function writeAll(events) {
  fs.writeFileSync(DB_FILE, JSON.stringify(events, null, 2));
}

// R (Read)  ->  SELECT * FROM eventos
export function findAll() {
  return readAll();
}

// C (Create)  ->  INSERT INTO eventos (...) VALUES (...)
export function create(data) {
  const events = readAll();
  // O "banco" gera o id, igual a um AUTO_INCREMENT/UUID no SQL.
  const newEvent = { id: randomUUID(), ...data };
  events.push(newEvent);
  writeAll(events);
  return newEvent;
}

// U (Update)  ->  UPDATE eventos SET ... WHERE id = ?
export function update(id, data) {
  const events = readAll();
  const index = events.findIndex((e) => e.id === id);
  if (index === -1) return null; // não achou: quem chamou decide o que fazer
  events[index] = { ...events[index], ...data, id };
  writeAll(events);
  return events[index];
}

// D (Delete)  ->  DELETE FROM eventos WHERE id = ?
export function remove(id) {
  const events = readAll();
  const filtered = events.filter((e) => e.id !== id);
  if (filtered.length === events.length) return false;
  writeAll(filtered);
  return true;
}
