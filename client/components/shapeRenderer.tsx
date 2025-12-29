import { Shape } from '@/lib/types';
import { ShapeNode } from './shape';

export function ShapeRenderer({
    shapes,
    ws,
}: {
    shapes: Record<string, Shape>;
    ws: React.RefObject<WebSocket | null>;
}) {
    return (
        <>
            {Object.values(shapes).map((shape) => (
                <ShapeNode
                    key={shape.id}
                    shape={shape}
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
                />
            ))}
        </>
    );
}
