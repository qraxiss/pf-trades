import { DatabaseSync } from "node:sqlite";

const database = new DatabaseSync('./db.sql')

database.exec(`CREATE TABLE IF NOT EXISTS vol (
        mc FLOAT(10),
        ts INTEGER
);`)

const insertQueryVol = database.prepare('INSERT INTO vol (mc, ts) VALUES (?, ?)');
const queryVol = database.prepare('SELECT * FROM vol');
const queryCount = database.prepare('SELECT COUNT(*) AS count FROM vol')

export function getAllVol() {
    return queryVol.all()
}

export function countVol(){
    return queryCount.get()
}

export function insertVol(mc: number, ts: number) {
    insertQueryVol.run(mc, ts)
}

database.exec(`
    CREATE TABLE IF NOT EXISTS volchange (
        ca VARCHAR(44),
        previousVol FLOAT(10)
    )
`)


database.exec(`
    CREATE TABLE IF NOT EXISTS volchange (
        ca VARCHAR(44) PRIMARY KEY,
        previousVol FLOAT(10)
    )
`)

const getVolChangeQuery = database.prepare('SELECT previousVol FROM volchange WHERE ca = ?');
const insertVolChangeQuery = database.prepare('INSERT INTO volchange (ca, previousVol) VALUES (?, ?)');
const updateVolChangeQuery = database.prepare('UPDATE volchange SET previousVol = ? WHERE ca = ?');

export function addMc(ca: string, newMc: number): number {
    const row = getVolChangeQuery.get(ca) as { previousVol: number } | undefined;

    if (!row) {
        insertVolChangeQuery.run(ca, newMc);
        return 0;
    }

    const oldMc = row.previousVol;
    updateVolChangeQuery.run(newMc, ca);

    return newMc - oldMc;
}


