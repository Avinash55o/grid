// index.ts

import WebSocket, { WebSocketServer } from 'ws';
import type { ClientMessage, ServerMessage } from './types';
import {
    addClientToSession,
    removeClientFromSession,
    addShape,
    moveShape,
    updateLabel,
    addConnection,
    deleteShape,
    deleteConnection,
    getSessionState,
    getAllClientsInSession,
    getClientSessionId,
} from './sessions';
import { generateId } from './utils';

const wss = new WebSocketServer({ port: 8080 });

console.log('WebSocket server running on ws://localhost:8080');

// clientId → WebSocket
const clients = new Map<string, WebSocket>();

type BroadcastMessage = Exclude<
    ServerMessage,
    { type: 'INIT' } | { type: 'ERROR' }
>;

wss.on('connection', (ws) => {
    const clientId = generateId();
    clients.set(clientId, ws);

    ws.on('message', (data) => {
        try {
            const msg = JSON.parse(data.toString()) as ClientMessage;
            handleClientMessage(clientId, msg);
        } catch {
            sendToClient(clientId, {
                type: 'ERROR',
                message: 'Invalid message format',
            });
        }
    });

    ws.on('close', () => {
        const leaveInfo = removeClientFromSession(clientId);
        if (leaveInfo) {
            const { sessionId, username } = leaveInfo;
            broadcastToAll(sessionId, {
                type: 'USER_LEFT',
                clientId,
                username
            });
        }
        clients.delete(clientId);
    });

    ws.on('error', (err) => {
        console.error('WebSocket error:', err);
        clients.delete(clientId);
    });
});

function handleClientMessage(clientId: string, msg: ClientMessage): void {
    switch (msg.type) {
        case 'JOIN': {
            const username = addClientToSession(msg.sessionId, clientId);
            const state = getSessionState(msg.sessionId);

            if (!state) {
                sendToClient(clientId, {
                    type: 'ERROR',
                    message: 'Session not found',
                });
                return;
            }

            // Send full state to joining client
            sendToClient(clientId, {
                type: 'INIT',
                state,
                clientId,
                username,
            });

            // Notify others
            const others = getAllClientsInSession(msg.sessionId).filter(
                (id) => id !== clientId
            );

            for (const otherId of others) {
                sendToClient(otherId, {
                    type: 'USER_JOINED',
                    clientId,
                    username,
                });
            }
            return;
        }

        case 'ADD_SHAPE': {
            const sessionId = getClientSessionId(clientId);
            if (!sessionId) return;

            if (addShape(sessionId, msg.shape)) {
                broadcastToAll(sessionId, {
                    type: 'SHAPE_ADDED',
                    shape: msg.shape,
                });
            }
            return;
        }

        case 'MOVE_SHAPE': {
            const sessionId = getClientSessionId(clientId);
            if (!sessionId) return;

            if (moveShape(sessionId, msg.id, msg.x, msg.y)) {
                broadcastToAll(sessionId, {
                    type: 'SHAPE_MOVED',
                    id: msg.id,
                    x: msg.x,
                    y: msg.y,
                });
            }
            return;
        }

        case 'UPDATE_LABEL': {
            const sessionId = getClientSessionId(clientId);
            if (!sessionId) return;

            if (updateLabel(sessionId, msg.id, msg.label)) {
                broadcastToAll(sessionId, {
                    type: 'LABEL_UPDATED',
                    id: msg.id,
                    label: msg.label,
                });
            }
            return;
        }

        case 'ADD_CONNECTION': {
            const sessionId = getClientSessionId(clientId);
            if (!sessionId) return;

            if (addConnection(sessionId, msg.connection)) {
                broadcastToAll(sessionId, {
                    type: 'CONNECTION_ADDED',
                    connection: msg.connection,
                });
            }
            return;
        }

        case 'DELETE_SHAPE': {
            const sessionId = getClientSessionId(clientId);
            if (!sessionId) return;

            if (deleteShape(sessionId, msg.id)) {
                broadcastToAll(sessionId, {
                    type: 'SHAPE_DELETED',
                    id: msg.id,
                });
            }
            return;
        }

        case 'DELETE_CONNECTION': {
            const sessionId = getClientSessionId(clientId);
            if (!sessionId) return;

            if (deleteConnection(sessionId, msg.id)) {
                broadcastToAll(sessionId, {
                    type: 'CONNECTION_DELETED',
                    id: msg.id,
                });
            }
            return;
        }
    }
}


function sendToClient(clientId: string, message: ServerMessage): void {
    const ws = clients.get(clientId);
    if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(message));
    }
}

function broadcastToAll(
    sessionId: string,
    message: BroadcastMessage
): void {
    const clientIds = getAllClientsInSession(sessionId);
    for (const id of clientIds) {
        sendToClient(id, message);
    }
}
