"use client"

import { Canvas } from "@/components/canvas";
import { Toolbar } from "@/components/toolbar";
import { ClientMessage, ServerMessage, SessionState } from "@/lib/types";
import { createSocket } from "@/lib/ws";
import { useParams } from "next/navigation"
import { useEffect, useRef, useState } from "react";

export default function SessionPage() {
    const params = useParams();
    const sessionId = params.code as string;

    const [connectFrom, setConnectFrom] = useState<string | null>(null);

    const [state, setState] = useState<SessionState>({
        shapes: {},
        connections: {},
        users: {},
    });

    const [selected, setSelected] = useState<string | null>(null);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Delete' && selected) {
                wsRef.current?.send(JSON.stringify({
                    type: 'DELETE_SHAPE',
                    id: selected,
                } as ClientMessage));
                setSelected(null);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [selected]);

    const wsRef = useRef<WebSocket | null>(null);

    useEffect(() => {
        const ws = createSocket(sessionId, handleServerMessage);
        wsRef.current = ws;

        return () => ws.close();
    }, [sessionId]);

    const handleServerMessage = (msg: ServerMessage) => {
        setState((prev) => {
            switch (msg.type) {
                case 'INIT':
                    return msg.state;

                case 'SHAPE_ADDED':
                    return {
                        ...prev,
                        shapes: { ...prev.shapes, [msg.shape.id]: msg.shape },
                    };

                case 'SHAPE_MOVED':
                    return {
                        ...prev,
                        shapes: {
                            ...prev.shapes,
                            [msg.id]: {
                                ...prev.shapes[msg.id],
                                x: msg.x,
                                y: msg.y,
                            },
                        },
                    };

                case 'LABEL_UPDATED':
                    return {
                        ...prev,
                        shapes: {
                            ...prev.shapes,
                            [msg.id]: {
                                ...prev.shapes[msg.id],
                                label: msg.label,
                            },
                        },
                    };

                case 'CONNECTION_ADDED':
                    return {
                        ...prev,
                        connections: {
                            ...prev.connections,
                            [msg.connection.id]: msg.connection,
                        },
                    };

                default:
                    return prev;
            }
        });
    };

    return (
        <div className="flex h-screen bg-neutral-900 text-white">
            <Toolbar ws={wsRef} />
            <Canvas
                state={state}
                ws={wsRef}
                connectFrom={connectFrom}
                setConnectFrom={setConnectFrom} />
        </div>
    )
}
