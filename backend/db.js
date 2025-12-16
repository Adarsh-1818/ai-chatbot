import sqlite3 from "sqlite3";

export const db = new sqlite3.Database("chatbot.db");

db.run(`
  CREATE TABLE IF NOT EXISTS documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content TEXT,
    embedding TEXT
  )
`);
