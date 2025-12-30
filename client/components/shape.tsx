import { Shape } from "@/lib/types";
import { useRef, useState } from "react";
import { ShapeVisual } from "./shapeVisual";

export function ShapeNode({
    shape,
    onMove,
    onLabelChange,
    highlighted,
    onClick
}: {
    shape: Shape;
    onMove: (x: number, y: number) => void;
    onLabelChange: (label: string) => void;
    highlighted: boolean;
    onClick: (e: React.MouseEvent) => void;
}) {
    const [dragging, setDragging] = useState(false);
    const [editing, setEditing] = useState(false);
    const [label, setLabel] = useState(shape.label);

    const start = useRef({ x: 0, y: 0 });

    const onMouseDown = (e: React.MouseEvent) => {
        if (editing) return;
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
            onDoubleClick={() => setEditing(true)}
            className="cursor-move"
            onClick={onClick}
        >
            <ShapeVisual shape={shape} />

            {!editing && (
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
            )}

            {editing && (
                <foreignObject
                    x={0}
                    y={shape.height / 2 - 12}
                    width={shape.width}
                    height={24}
                >
                    <input
                        autoFocus
                        value={label}
                        onChange={(e) => setLabel(e.target.value)}
                        onBlur={() => {
                            setEditing(false);
                            onLabelChange(label);
                        }}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                setEditing(false);
                                onLabelChange(label);
                            }
                        }}
                        className="w-full text-center text-sm bg-neutral-800 text-white outline-none"
                    />
                </foreignObject>
            )}
        </g>
    )
}