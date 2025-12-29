import { Connection, Shape } from '@/lib/types';

export function ConnectionRenderer({
    connections,
    shapes,
}: {
    connections: Record<string, Connection>;
    shapes: Record<string, Shape>;
}) {
    return (
        <>
            {Object.values(connections).map((conn) => {
                const from = shapes[conn.from];
                const to = shapes[conn.to];
                if (!from || !to) return null;

                return (
                    <line
                        key={conn.id}
                        x1={from.x + from.width / 2}
                        y1={from.y + from.height / 2}
                        x2={to.x + to.width / 2}
                        y2={to.y + to.height / 2}
                        stroke="#9ca3af"
                        strokeWidth={2}
                    />
                );
            })}
        </>
    );
}
