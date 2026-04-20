import { type SQLiteDatabase, openDatabaseSync } from 'expo-sqlite';

let singleton: SQLiteDatabase | null = null;

export function getDatabase(): SQLiteDatabase {
  if (!singleton) {
    singleton = openDatabaseSync('negocio.db');
    migrate(singleton);
  }
  return singleton;
}

function migrate(db: SQLiteDatabase) {
  db.execSync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS skill (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL
    );
    CREATE UNIQUE INDEX IF NOT EXISTS idx_skill_name ON skill(name);

    CREATE TABLE IF NOT EXISTS certification (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      issuer TEXT
    );

    CREATE TABLE IF NOT EXISTS experience (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      company TEXT NOT NULL,
      start_year INTEGER,
      end_year INTEGER,
      notes TEXT
    );

    CREATE TABLE IF NOT EXISTS pathway (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT
    );

    CREATE TABLE IF NOT EXISTS school (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS application_task (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      school_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      done INTEGER NOT NULL DEFAULT 0,
      due_date TEXT,
      sort_order INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (school_id) REFERENCES school(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS kv_store (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  const row = db.getFirstSync<{ n: number }>('SELECT COUNT(*) as n FROM pathway');
  if (row && row.n === 0) {
    db.execSync(`
      INSERT INTO pathway (name, description) VALUES
      ('STEM & Engineering', 'Technical degrees and quantitative careers'),
      ('Health & Biosciences', 'Clinical, lab, and public health tracks'),
      ('Trades & Applied Tech', 'Apprenticeships and hands-on certifications'),
      ('Business & Policy', 'Management, finance, and civic pathways');
    `);
  }
}

export const DEFAULT_APPLICATION_TASKS = [
  'Portal / Common App setup',
  'Transcripts requested',
  'Personal statement draft',
  'Recommendations secured',
  'Test scores submitted',
];
