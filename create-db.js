const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./db.sqlite');

db.serialize(() => {
  // tickets tablosu
  db.run(`
    CREATE TABLE IF NOT EXISTS tickets (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      channel_id TEXT,
      category TEXT,
      status TEXT,
      created_at TEXT
    )
  `);

  // messages tablosu (her ticket için mesajlar / ilk mesaj problem olacak)
  db.run(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ticket_id TEXT,
      author_id TEXT,
      content TEXT,
      created_at TEXT,
      FOREIGN KEY (ticket_id) REFERENCES tickets(id)
    )
  `);

  console.log("✔ DB tabloları oluşturuldu (veya zaten mevcut).");
  db.close();
});
