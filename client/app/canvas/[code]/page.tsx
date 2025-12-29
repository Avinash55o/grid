"use client"

import { Canvas } from "@/components/canvas";
import { Toolbar } from "@/components/toolbar";
import { ServerMessage, SessionState } from "@/lib/types";
import { createSocket } from "@/lib/ws";
import { useParams } from "next/navigation"
import { useEffect, useRef, useState } from "react";

export default function SessionPage() {
    const params = useParams();
    const sessionId = params.code as string;

    const [state, setState] = useState<SessionState>({
        shapes: {},
        connections: {},
        users: {},
    });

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
            <Canvas state={state} ws={wsRef} />
        </div>
    )
}
