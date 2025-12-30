
import { Shape } from '@/lib/types';

export function ShapeVisual({ shape }: { shape: Shape }) {
    const { width, height, type } = shape;

    // 🔥 visual scale (global)
    const SCALE = 2;
    const w = width * SCALE;
    const h = height * SCALE;

    switch (type) {
        /* =========================
           RECT / SERVICE
        ========================== */
        case 'rectangle':
            return (
                <rect
                    width={w}
                    height={h}
                    rx={12}
                    fill="#020617"
                    stroke="#6366f1"
                    strokeWidth={2}
                />
            );

        /* =========================
           LOAD BALANCER (wide pill)
        ========================== */
        case 'loadbalancer':
            return (
                <rect
                    width={w}
                    height={h}
                    rx={h / 2}
                    fill="#020617"
                    stroke="#a78bfa"
                    strokeWidth={2}
                />
            );

        /* =========================
           LARGE CIRCLE
        ========================== */
        case 'circle':
            return (
                <circle
                    cx={w / 2}
                    cy={h / 2}
                    r={Math.min(w, h) * 0.48}
                    fill="#020617"
                    stroke="#22c55e"
                    strokeWidth={2}
                />
            );

        /* =========================
           USER (VERTICAL)
        ========================== */
        case 'user':
            return (
                <>
                    {/* head */}
                    <circle
                        cx={w / 2}
                        cy={h * 0.22}
                        r={h * 0.14}
                        fill="#020617"
                        stroke="#22c55e"
                        strokeWidth={2}
                    />

                    {/* body */}
                    <rect
                        x={w * 0.25}
                        y={h * 0.38}
                        width={w * 0.5}
                        height={h * 0.45}
                        rx={w * 0.25}
                        fill="#020617"
                        stroke="#22c55e"
                        strokeWidth={2}
                    />
                </>
            );

        /* =========================
           DATABASE (TALL CYLINDER)
        ========================== */
        case 'database': {
            const cap = h * 0.12;

            return (
                <>
                    {/* top */}
                    <ellipse
                        cx={w / 2}
                        cy={cap}
                        rx={w / 2 - 2}
                        ry={cap}
                        fill="#020617"
                        stroke="#f59e0b"
                        strokeWidth={2}
                    />

                    {/* body */}
                    <rect
                        y={cap}
                        width={w}
                        height={h - cap * 2}
                        fill="#020617"
                        stroke="#f59e0b"
                        strokeWidth={2}
                    />

                    {/* bottom */}
                    <ellipse
                        cx={w / 2}
                        cy={h - cap}
                        rx={w / 2 - 2}
                        ry={cap}
                        fill="#020617"
                        stroke="#f59e0b"
                        strokeWidth={2}
                    />
                </>
            );
        }

        /* =========================
           QUEUE (HORIZONTAL BLOCKS)
        ========================== */
        case 'queue': {
            const blocks = 4;
            const gap = 6;
            const blockW = (w - gap * (blocks - 1)) / blocks;

            return (
                <>
                    {Array.from({ length: blocks }).map((_, i) => (
                        <rect
                            key={i}
                            x={i * (blockW + gap)}
                            width={blockW}
                            height={h}
                            rx={6}
                            fill="#020617"
                            stroke="#ec4899"
                            strokeWidth={2}
                        />
                    ))}
                </>
            );
        }

        /* =========================
           LARGE CLOUD (REAL SHAPE)
        ========================== */
        case 'cloud':
            return (
                <path
                    d="
                        M 40 90
                        C 20 90 20 65 45 65
                        C 50 35 90 35 95 65
                        C 120 65 120 90 100 90
                        Z
                    "
                    transform={`scale(${w / 140}, ${h / 100})`}
                    fill="#020617"
                    stroke="#38bdf8"
                    strokeWidth={2}
                />
            );

        default:
            return null;
    }
}


