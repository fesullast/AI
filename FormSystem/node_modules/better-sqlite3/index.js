/**
 * polyfills/better-sqlite3/index.js  (ESM)
 *
 * Node.js 22.5+ 組み込みの node:sqlite を better-sqlite3 互換 API でラップ。
 * ESM として書かれており Vite の SSR モジュールランナーで動作する。
 * createRequire を使うことで node:sqlite を同期的にロードする。
 */
import { createRequire } from 'module';

const _require          = createRequire(import.meta.url);
const { DatabaseSync }  = _require('node:sqlite');

// ── Statement ラッパー ─────────────────────────────────────────────────
class Statement {
  constructor(stmt) {
    this._stmt = stmt;
    this._raw  = false; // raw モード: true のとき get/all が配列を返す
  }

  run(...args) { return this._stmt.run(...args) ?? { changes: 0, lastInsertRowid: 0 }; }

  all(...args) {
    const rows = this._stmt.all(...args) ?? [];
    // Drizzle は stmt.raw().all() で配列の配列を期待する
    return this._raw ? rows.map((r) => Object.values(r)) : rows;
  }

  get(...args) {
    const row = this._stmt.get(...args);
    if (row === undefined || row === null) return row;
    // Drizzle は stmt.raw().get() で配列を期待する
    return this._raw ? Object.values(row) : row;
  }

  iterate(...args) { return this.all(...args)[Symbol.iterator](); }

  // raw モードの切り替え（better-sqlite3 互換）
  // Drizzle は stmt.raw().get() / stmt.raw().all() という形で呼び出す
  raw(enabled = true) {
    this._raw = enabled !== false;
    return this;
  }

  // Fluent API スタブ（better-sqlite3 互換・no-op）
  pluck()        { return this; }
  bind()         { return this; }
  columns()      { return []; }
  safeIntegers() { return this; }
  expand()       { return this; }
}

// ── Database ラッパー ───────────────────────────────────────────────────
class Database {
  constructor(path, _options) {
    this._db   = new DatabaseSync(path);
    this._open = true;
  }

  prepare(sql) { return new Statement(this._db.prepare(sql)); }

  exec(sql) { this._db.exec(sql); return this; }

  pragma(statement, options) {
    const sql = `PRAGMA ${statement}`;
    try {
      const rows = this._db.prepare(sql).all();
      if (options?.simple) {
        return rows.length > 0 ? Object.values(rows[0])[0] : undefined;
      }
      return rows;
    } catch (_) {
      try { this._db.exec(sql); } catch (_2) { /* 無視 */ }
      return [];
    }
  }

  transaction(fn) {
    const db = this._db;
    function wrapper(...args) {
      db.exec('BEGIN');
      try {
        const result = fn.apply(this, args);
        db.exec('COMMIT');
        return result;
      } catch (err) {
        try { db.exec('ROLLBACK'); } catch (_) { /* 無視 */ }
        throw err;
      }
    }
    // better-sqlite3 互換プロパティ
    wrapper.default   = wrapper;
    wrapper.deferred  = wrapper;
    wrapper.immediate = wrapper;
    wrapper.exclusive = wrapper;
    return wrapper;
  }

  async backup(destination) {
    const dest = String(destination).replace(/\\/g, '/');
    this._db.exec(`VACUUM INTO '${dest}'`);
  }

  close() { this._db.close(); this._open = false; }

  get open()          { return this._open; }
  get name()          { return ''; }
  get memory()        { return false; }
  get readonly()      { return false; }
  get inTransaction() { return false; }
}

export default Database;
export { Database };
export class SqliteError extends Error {
  constructor(message, code) {
    super(message);
    this.name = 'SqliteError';
    this.code = code;
  }
}
