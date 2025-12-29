import { ClientMessage, Shape } from "@/lib/types"
import { randomUUID } from "crypto"

export function Toolbar({ ws }: {
    ws: React.RefObject<WebSocket | null>
}) {
    const addShape = () => {
        const shape: Shape = {
            id: randomUUID(),
            type: 'rectangle',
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
            <button
                onClick={addShape}
                className="w-full bg-indigo-600 hover:bg-indigo-500 px-3 py-2 rounded"
            >
                Add Rectangle
            </button>
        </div>
    );
}