import { SessionState } from "@/lib/types";
import { ConnectionRenderer } from "./connection";
import { Grid } from "./grid";
import { ShapeRenderer } from "./shapeRenderer";

export function Canvas({
    state,
    ws,
    connectFrom,
    setConnectFrom,
}: {
    state: SessionState;
    ws: React.RefObject<WebSocket | null>;
    connectFrom: string | null;
    setConnectFrom: (id: string | null) => void;
}) {
    return (
        <svg
            className="flex-1 w-full h-full"
            onClick={() => setConnectFrom(null)}
        >
            {/* arrow marker */}
            <defs>
                <marker
                    id="arrow"
                    viewBox="0 0 10 10"
                    refX="9"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                >
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#e5e7eb" />
                </marker>
            </defs>

            <Grid />
            <ConnectionRenderer
                connections={state.connections}
                shapes={state.shapes}
            />
            <ShapeRenderer
                shapes={state.shapes}
                ws={ws}
                connectFrom={connectFrom}
                setConnectFrom={setConnectFrom}
            />
        </svg>
    );
}

