import { Shape } from '@/lib/types';
import { ShapeNode } from './shape';

export function ShapeRenderer({
    shapes,
    ws,
    connectFrom,
    setConnectFrom,
}: {
    shapes: Record<string, Shape>;
    ws: React.RefObject<WebSocket | null>;
    connectFrom: string | null;
    setConnectFrom: (id: string | null) => void;
}) {
    return (
        <>
            {Object.values(shapes).map((shape) => (
                <ShapeNode
                    key={shape.id}
                    shape={shape}
                    highlighted={connectFrom === shape.id}
                    onClick={(e) => {
                        e.stopPropagation();
                        console.log('Connecting', connectFrom, '→', shape.id);


                        if (!connectFrom) {
                            setConnectFrom(shape.id);
                            return;
                        }

                        if (connectFrom === shape.id) {
                            setConnectFrom(null);
                            return;
                        }

                        ws.current?.send(
                            JSON.stringify({
                                type: 'ADD_CONNECTION',
                                connection: {
                                    id: crypto.randomUUID(),
                                    from: connectFrom,
                                    to: shape.id,
                                },
                            })
                        );

                        setConnectFrom(null);
                    }}
                    onMove={(x, y) => {
                        ws.current?.send(
                            JSON.stringify({
                                type: 'MOVE_SHAPE',
                                id: shape.id,
                                x,
                                y,
                            })
                        );
                    }}
                    onLabelChange={(label) => {
                        ws.current?.send(
                            JSON.stringify({
                                type: 'UPDATE_LABEL',
                                id: shape.id,
                                label,
                            })
                        );
                    }}
                />
            ))}
        </>
    );
}
