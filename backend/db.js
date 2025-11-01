const sqlite3 = require('sqlite3');
const { open } = require('sqlite');


async function init() {
const db = await open({ filename: './data.sqlite', driver: sqlite3.Database });
// run migrations
const fs = require('fs');
const sql = fs.readFileSync('./migrations.sql', 'utf8');
await db.exec(sql);
return db;
}


module.exports = { init };