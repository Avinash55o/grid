import { Connection, SessionState, Shape } from "./types";
import { getRandomUniqueUsername } from "./utils";

const sessions = new Map<string, SessionState>();
const clientSessions = new Map<string, string>(); // to track with client belongs to which session

export function createOrGetSession(sessionId: string): SessionState {
    if (!sessions.has(sessionId)) {
        sessions.set(sessionId, {
            shapes: {},
            connections: {},
            users: {},
        });
    }
    return sessions.get(sessionId)!;
}

export function addClientToSession(sessionId: string, clientId: string): string {
    const session = createOrGetSession(sessionId);

    const existingUsernames = new Set(Object.values(session.users));
    const username = getRandomUniqueUsername(existingUsernames);

    session.users[clientId] = username;
    clientSessions.set(clientId, sessionId);
    return username;
}

export function removeClientFromSession(clientId: string): { sessionId: string; username: string } | null {
    const sessionId = clientSessions.get(clientId);
    if (!sessionId) return null;

    const session = sessions.get(sessionId);
    if (!session) {
        clientSessions.delete(clientId);
        return null;
    }

    const username = session.users[clientId];
    delete session.users[clientId];
    clientSessions.delete(clientId);

    // Clean up empty sessions
    if (Object.keys(session.users).length === 0) {
        sessions.delete(sessionId);
    }

    return { sessionId, username };
}

export function addShape(sessionId: string, shape: Shape): boolean {
    const session = sessions.get(sessionId);
    if (!session) return false;

    session.shapes[shape.id] = shape;

    return true;
}

export function moveShape(sessionId: string, id: string, x: number, y: number): boolean {
    const session = sessions.get(sessionId);
    if (!session || !session.shapes[id]) return false;

    session.shapes[id].x = x;
    session.shapes[id].y = y;

    return true;
}

export function updateLabel(sessionId: string, id: string, label: string): boolean {
    const session = sessions.get(sessionId);
    if (!session || !session.shapes[id]) return false;

    session.shapes[id].label = label;

    return true;
}

export function addConnection(sessionId: string, connection: Connection): boolean {
    const session = sessions.get(sessionId);
    if (!session) return false;
    // Optional: validate that 'from' and 'to' shapes exist

    session.connections[connection.id] = connection;
    return true;
}

export function deleteShape(sessionId: string, id: string): boolean {
    const session = sessions.get(sessionId);
    if (!session || !session.shapes[id]) return false;

    delete session.shapes[id];

    // Also remove any connections referencing this shape
    for (const connId in session.connections) {
        const conn = session.connections[connId];
        if (conn.from === id || conn.to === id) {
            delete session.connections[connId];
        }
    }
    return true;
}

export function deleteConnection(sessionId: string, id: string): boolean {
    const session = sessions.get(sessionId);
    if (!session || !session.connections[id]) return false;

    delete session.connections[id];

    return true;
}

export function getSessionState(sessionId: string): SessionState | null {
    return sessions.get(sessionId) || null;
}

export function getAllClientsInSession(sessionId: string): string[] {
    const session = sessions.get(sessionId);
    if (!session) return [];
    return Object.keys(session.users);
}

export function getClientSessionId(clientId: string): string | null {
    return clientSessions.get(clientId) ?? null;
}