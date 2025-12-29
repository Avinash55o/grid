import type { RefObject } from "react";
import { SessionState } from "@/lib/types";
import { Grid } from "./grid";
import { ConnectionRenderer } from "./connection";
import { ShapeRenderer } from "./shapeRenderer";

export function Canvas({
    state,
    ws,
}: {
    state: SessionState;
    ws: RefObject<WebSocket | null>;
}) {
    return (
        <svg>
            <Grid />
            <ConnectionRenderer
                connections={state.connections}
                shapes={state.shapes}
            />
            <ShapeRenderer shapes={state.shapes} ws={ws} />
        </svg>
    )
}
