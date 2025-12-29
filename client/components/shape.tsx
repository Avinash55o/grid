import { Shape } from "@/lib/types";
import { useRef, useState } from "react";

export function ShapeNode({
    shape,
    onMove
}: {
    shape: Shape;
    onMove: (x: number, y: number) => void;
}) {
    const [dragging, setDragging] = useState(false);
    const start = useRef({ x: 0, y: 0 });

    const onMouseDown = (e: React.MouseEvent) => {
        setDragging(true);

        start.current = {
            x: e.clientX - shape.x,
            y: e.clientY - shape.y,
        };
    };

    const onMouseMove = (e: React.MouseEvent) => {
        if (!dragging) return;

        onMove(e.clientX - start.current.x, e.clientY - start.current.y);
    };

    const onMouseUp = () => setDragging(false);

    return (
        <g
            transform={`translate(${shape.x}, ${shape.y})`}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            className="cursor-move"
        >
            <rect
                width={shape.width}
                height={shape.height}
                rx={8}
                fill="#1f2937"
                stroke="#6366f1"
            />
            <text
                x={shape.width / 2}
                y={shape.height / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="white"
                fontSize={14}
            >
                {shape.label}
            </text>
        </g>
    )
}