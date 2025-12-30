import { generateId } from "@/app/page";
import { exportCanvas } from "@/lib/export";
import { ClientMessage, Shape, ShapeType } from "@/lib/types"

const shapes: ShapeType[] = ['circle', 'rectangle', 'queue', 'database', 'cloud', 'user', 'loadbalancer'];

export function Toolbar({ ws }: {
    ws: React.RefObject<WebSocket | null>
}) {
    const addShape = (shapeType: ShapeType) => {
        const shape: Shape = {
            id: generateId(),
            type: shapeType,
            label: 'New Service',
            x: 100,
            y: 100,
            width: 140,
            height: 60,
        };

        const addShapeMessage: ClientMessage = {
            type: 'ADD_SHAPE',
            shape,
        }

        ws.current?.send(JSON.stringify(addShapeMessage));
    };

    return (
        <div className="w-56 p-4 border-r border-white/10">

            {
                shapes.map((shape, index) => (
                    <button
                        key={index}
                        onClick={() => addShape(shape)}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 px-3 py-2 rounded"
                    >
                        Add {shape.toUpperCase()}
                    </button>
                ))
            }

            <button
                onClick={() => {
                    const el = document.querySelector('svg');
                    if (el) exportCanvas(el as unknown as HTMLElement);
                }}
            >
                Export PNG
            </button>

        </div>
    );
}