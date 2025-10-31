import { addMc, countVol, getAllVol, insertVol } from "./database";
import { DatabaseSync } from "node:sqlite";
import type { TradeCreatedEvent } from "./types";

const database = new DatabaseSync('./db.sql')

database.exec(`
      CREATE TABLE IF NOT EXISTS vols (
        mc FLOAT(10),
        ts INTEGER
      );  
`)

const socket = new WebSocket(
    "wss://frontend-api-v3.pump.fun/socket.io/?EIO=4&transport=websocket"
);

socket.onclose = (e: Event)=>{
    console.log(e)
    throw new Error('closed')
};

socket.onerror = console.log;
socket.onopen = (e: Event) => {
    console.log(e);
    socket.send("40");
};

let usdMc = 0;
let isUsdMcLocked = false


setInterval(function () {
    const mc = usdMc;
    const ts = new Date().getTime();
    isUsdMcLocked = true;
    usdMc = 0;
    insertVol(mc, ts);
    isUsdMcLocked = false;
}, 1000)

socket.onmessage = async function (e) {

    if (e.data === "2") {
        socket.send("3");
    }
    const data: string = e.data;

    if (data.includes("tradeCreated")) {
        const [_, trade]: TradeCreatedEvent = JSON.parse(data.slice(2));

        while (isUsdMcLocked) {
            await new Promise(resolve => setTimeout(resolve, 100))
        }

        usdMc += Math.abs(addMc(trade.mint, trade.market_cap))

        console.log(`count: ${countVol()?.count}`)
    }
};

