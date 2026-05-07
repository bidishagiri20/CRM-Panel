import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

export interface User {
  id: string;
  email: string;
  password_hash: string;
  created_at: string;
}

export interface Template {
  id: string;
  user_id: string;
  specialization: string;
  work_style: 'Remote' | 'Hybrid' | 'On-site';
  default_sections: string;
  created_at: string;
  updated_at: string;
}

export interface Client {
  id: string;
  user_id: string;
  name: string;
  project_summary: string;
  goals: string;
  status: 'Active' | 'Paused' | 'Completed';
  created_at: string;
  updated_at: string;
}

interface Database {
  users: User[];
  templates: Template[];
  clients: Client[];
}

function ensureDbFile(): void {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ users: [], templates: [], clients: [] }, null, 2));
  }
}

function readDb(): Database {
  ensureDbFile();
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

function writeDb(db: Database): void {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

// Users
export function getUserByEmail(email: string): User | undefined {
  const db = readDb();
  return db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function getUserById(id: string): User | undefined {
  const db = readDb();
  return db.users.find((u) => u.id === id);
}

export function createUser(user: User): User {
  const db = readDb();
  db.users.push(user);
  writeDb(db);
  return user;
}

// Templates
export function getTemplateByUserId(userId: string): Template | undefined {
  const db = readDb();
  return db.templates.find((t) => t.user_id === userId);
}

export function upsertTemplate(template: Template): Template {
  const db = readDb();
  const existingIndex = db.templates.findIndex((t) => t.user_id === template.user_id);
  if (existingIndex >= 0) {
    db.templates[existingIndex] = template;
  } else {
    db.templates.push(template);
  }
  writeDb(db);
  return template;
}

// Clients
export function getClientsByUserId(userId: string): Client[] {
  const db = readDb();
  return db.clients.filter((c) => c.user_id === userId);
}

export function getClientById(id: string): Client | undefined {
  const db = readDb();
  return db.clients.find((c) => c.id === id);
}

export function createClient(client: Client): Client {
  const db = readDb();
  db.clients.push(client);
  writeDb(db);
  return client;
}

export function updateClient(id: string, updates: Partial<Omit<Client, 'id' | 'user_id' | 'created_at'>>): Client | undefined {
  const db = readDb();
  const index = db.clients.findIndex((c) => c.id === id);
  if (index === -1) return undefined;
  db.clients[index] = { ...db.clients[index], ...updates, updated_at: new Date().toISOString() };
  writeDb(db);
  return db.clients[index];
}

export function deleteClient(id: string): boolean {
  const db = readDb();
  const index = db.clients.findIndex((c) => c.id === id);
  if (index === -1) return false;
  db.clients.splice(index, 1);
  writeDb(db);
  return true;
}
