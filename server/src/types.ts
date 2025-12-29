export type ShapeType =
    | 'rectangle'
    | 'circle'
    | 'database'
    | 'queue'
    | 'loadbalancer'
    | 'user'
    | 'cloud';

export type Shape = {
    id: string;
    type: ShapeType;
    label: string;
    x: number; // x axis position on the canvas
    y: number; // y axis position on the canvas
    width: number;
    height: number;
};

// arrow/connection between two shapes
export type Connection = {
    id: string;
    from: string; // shape id
    to: string; // shape id
};

export type SessionState = {
    shapes: Record<string, Shape>;      // keyed by id
    connections: Record<string, Connection>;
    users: Record<string, string>;      // clientId → username (random but unique per session)
};

export type ClientMessage =
    | { type: 'JOIN'; sessionId: string }
    | { type: 'ADD_SHAPE'; shape: Shape }
    | { type: 'MOVE_SHAPE'; id: string; x: number; y: number }
    | { type: 'UPDATE_LABEL'; id: string; label: string }
    | { type: 'ADD_CONNECTION'; connection: Connection }
    | { type: 'DELETE_SHAPE'; id: string }
    | { type: 'DELETE_CONNECTION'; id: string };

export type ServerMessage =
    | { type: 'INIT'; state: SessionState; clientId: string; username: string }
    | { type: 'SHAPE_ADDED'; shape: Shape }
    | { type: 'SHAPE_MOVED'; id: string; x: number; y: number }
    | { type: 'LABEL_UPDATED'; id: string; label: string }
    | { type: 'CONNECTION_ADDED'; connection: Connection }
    | { type: 'SHAPE_DELETED'; id: string }
    | { type: 'CONNECTION_DELETED'; id: string }
    | { type: 'USER_JOINED'; clientId: string; username: string }
    | { type: 'USER_LEFT'; clientId: string; username: string }
    | { type: 'ERROR'; message: string };