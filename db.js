const sqlite3 = require('sqlite3').verbose();
const DB_FILE = 'database.sqlite';
const db = new sqlite3.Database(DB_FILE);

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

// Initialize schema and seed data
(async () => {
  try {
    await run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      email TEXT UNIQUE,
      password TEXT,
      fullname TEXT,
      usertype TEXT,
      created_at TEXT
    )`);

    await run(`CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      code TEXT,
      instructor TEXT
    )`);

    await run(`CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      message TEXT,
      created_at TEXT
    )`);

    const rows = await all('SELECT COUNT(*) as cnt FROM courses');
    if (!rows || rows.length === 0 || rows[0].cnt === 0) {
      const seed = [
        ['Data Structures', 'CS201', 'Dr. Sarah Johnson'],
        ['Calculus II', 'MATH202', 'Prof. Michael Chen'],
        ['Physics I', 'PHY101', 'Dr. Amanda Rodriguez'],
        ['English Composition', 'ENG102', 'Prof. James Wilson']
      ];
      for (const c of seed) {
        await run('INSERT INTO courses (name,code,instructor) VALUES (?,?,?)', c);
      }
    }

    const users = await all('SELECT COUNT(*) as cnt FROM users');
    if (!users || users.length === 0 || users[0].cnt === 0) {
      const demoUsers = [
        ['student', 'student@college.edu', '123456', 'John Doe', 'student'],
        ['teacher', 'teacher@college.edu', '123456', 'Dr. Sarah Johnson', 'teacher'],
        ['parent', 'parent@email.com', '123456', 'Robert Doe', 'parent']
      ];
      for (const u of demoUsers) {
        await run('INSERT INTO users (username,email,password,fullname,usertype,created_at) VALUES (?,?,?,?,?,?)',
          [...u, new Date().toISOString()]);
      }
    }
  } catch (err) {
    console.error('DB initialization error:', err);
  }
})();

module.exports = { run, all, get, db };
