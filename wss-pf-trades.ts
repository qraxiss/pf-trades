import { TradeCreatedEvent } from "./types";

const socket = new WebSocket(
    "wss://frontend-api-v3.pump.fun/socket.io/?EIO=4&transport=websocket"
);


socket.onclose = console.log;
socket.onerror = console.log;
socket.onopen = (e: Event) => {

    console.log(e)

    socket.send("40");
};
socket.onmessage = function (e) {

    if (e.data === "2") {
        socket.send("3");
    }

    const data: string = e.data;

    if (data.includes("tradeCreated")) {
        const [_, trade]: TradeCreatedEvent = JSON.parse(data.slice(2));

        const importantInfos = {
            amount: trade.token_amount,
            supply: trade.total_supply
        }

        console.log(importantInfos);
    }
};
