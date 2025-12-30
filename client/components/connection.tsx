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

                const x1 = from.x + from.width / 2;
                const y1 = from.y + from.height / 2;
                const x2 = to.x + to.width / 2;
                const y2 = to.y + to.height / 2;

                return (
                    <line
                        key={conn.id}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#e5e7eb"          // light gray (good on dark)
                        strokeWidth={2}
                        markerEnd="url(#arrow)" // 👈 arrowhead
                        pointerEvents="none"    // don’t block mouse clicks
                    />
                );
            })}
        </>
    );
}

