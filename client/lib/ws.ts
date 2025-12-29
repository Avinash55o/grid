import { ClientMessage, ServerMessage } from "./types";

export function createSocket(
    sessionId: string,
    onMessage: (msg: ServerMessage) => void
) {
    const ws = new WebSocket('ws://localhost:8080');

    ws.onopen = () => {
        const joinMessage: ClientMessage = {
            type: 'JOIN',
            sessionId,
        };

        ws.send(JSON.stringify(joinMessage));
    };

    ws.onmessage = (event) => {
        const message = JSON.parse(event.data) as ServerMessage;
        onMessage(message);
    };

    return ws;
}